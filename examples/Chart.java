import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;

class Chart {
    public static void main(String[] args) throws Exception {
        String key = System.getenv("ORBITYAO_SANDBOX_KEY");
        if (key == null || !key.matches("[!-~]+")) throw new IllegalArgumentException("Missing or invalid sandbox key");
        String body = """
                {"apiVersion":"v1","mode":"CHART","input":{"local":"2001-03-05T08:00","zone":"Asia/Shanghai","sex":"MALE","query":"2024-01-02T07:15"}}
                """;
        var request = HttpRequest.newBuilder(URI.create(
                "https://orbityao-internal-s.tiboresetradar.workers.dev/sandbox/developer/v1/engines/bazi/calculations"))
                .header("Authorization", "Bearer " + key)
                .header("Content-Type", "application/json")
                .timeout(Duration.ofSeconds(20))
                .POST(HttpRequest.BodyPublishers.ofString(body)).build();
        var response = HttpClient.newHttpClient().send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println(response.statusCode());
        if (response.statusCode() != 200) System.exit(1);
        System.out.println(response.body());
    }
}
