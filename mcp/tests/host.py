"""Optional macOS/Linux integration with a locally installed Codex app-server.

Never trigger a model turn. Use a temporary home and only synthetic data.
"""
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
ENGINES = ('bazi', 'ziwei', 'qimen', 'meihua', 'liuren', 'liuyao')


def check(config, replay):
    with tempfile.TemporaryDirectory() as home:
        env = dict(PATH=os.environ['PATH'], HOME=home, CODEX_HOME=home, TMPDIR=home)
        count = Path(home) / 'calls'
        count.write_bytes(b'')
        # Redirect the existing fixture's fetch counter (fd 3) to this test's own file.
        # Positional arguments keep checkout paths out of shell code.
        command = json.dumps(config['command'])
        args = ['/bin/sh', '-c', 'exec "$@" 3>>"$0"', str(count),
                config['command'], '--import', (ROOT / 'mcp/tests/transport.mjs').as_uri(),
                *config['args']]
        toml = subprocess.check_output(['node', 'mcp/config.mjs', '--codex'],
                                       cwd=ROOT, env=env, text=True)
        assert toml.splitlines() == ['[mcp_servers.orbityao]', 'command = ' + command,
                                     'args = ' + json.dumps(config['args'], ensure_ascii=False)]
        toml = toml.replace(command, json.dumps(args[0]), 1).split('args = ')[0]
        toml += 'args = ' + json.dumps(args[1:], ensure_ascii=False) + '\n'
        if replay:
            toml += 'env = { ORBITYAO_SANDBOX_KEY = "synthetic-sandbox" }\n'
        (Path(home) / 'config.toml').write_text(toml, encoding='utf-8')
        with subprocess.Popen([
            'codex', 'app-server', '-c', 'analytics.enabled=false',
            '-c', 'model_provider="localtest"', '-c',
            'model_providers.localtest={name="Localtest",base_url="http://127.0.0.1:1/v1",wire_api="responses"}'
        ], cwd=home, env=env, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
            text=True, encoding='utf-8') as process:
            ids = iter(range(100))

            def call(method, **params):
                request_id = next(ids)
                print(json.dumps(dict(method=method, params=params, id=request_id)),
                      file=process.stdin, flush=True)
                for line in process.stdout:
                    reply = json.loads(line)
                    if 'id' in reply:
                        assert reply['id'] == request_id and 'error' not in reply, reply
                        return reply['result']
                raise RuntimeError('Codex disconnected')

            try:
                hello = call('initialize', clientInfo=dict(name='localtest', version='1'),
                             capabilities=dict(experimentalApi=True))
                assert Path(hello['codexHome']).samefile(home)
                print('{"method":"initialized"}', file=process.stdin, flush=True)
                thread = call('thread/start', ephemeral=True, cwd=home, sandbox='read-only',
                              approvalPolicy='on-request')['thread']['id']
                server, = call('mcpServerStatus/list', threadId=thread, serverName='orbityao')['data']
                assert server['runtimeStatus'] == 'connected'
                assert set(server['tools']) == {'orbityao_' + name for name in ENGINES}
                print(hello['userAgent'], server['serverInfo']['version'], sorted(server['tools']))
                for index, name in enumerate(ENGINES, 1):
                    sample = json.loads((ROOT / 'samples' / (name + '.json')).read_text(encoding='utf-8'))
                    result = call('mcpServer/tool/call', threadId=thread, server='orbityao',
                                  tool='orbityao_' + name, arguments=sample['request'])
                    assert result['isError'] is (not replay)
                    body = json.loads(result['content'][0]['text'])
                    assert body == (sample['response'] if replay else {'code': 'KEY_NOT_CONFIGURED'})
                    assert count.read_bytes() == b'.' * (index if replay else 0)
                print('replay' if replay else 'no key', '6/6, intercepted fetch calls:', count.stat().st_size)
            finally:
                process.stdin.close()
                try:
                    process.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    process.kill()
                    raise


if __name__ == '__main__':
    if not __debug__ or not shutil.which('codex'):
        raise SystemExit('Requires local Codex CLI and Python assertions enabled')
    registration = json.loads(subprocess.check_output(
        ['node', 'mcp/config.mjs'], cwd=ROOT, env={'PATH': os.environ['PATH']}))
    for mode in (False, True):
        check(registration['mcpServers']['orbityao'], mode)
