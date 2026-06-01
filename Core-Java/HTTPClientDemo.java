// Task 36 – HTTP Client API (Java 11+)
import java.net.http.*;
import java.net.URI;
import java.io.IOException;
import java.util.*;
class HTTPClientDemo {
    public static void main(String[] args) throws Exception {
        HttpClient  client  = HttpClient.newHttpClient();
        HttpRequest request = HttpRequest.newBuilder()
                                .uri(URI.create("https://api.github.com/users/octocat"))
                                .header("Accept", "application/json")
                                .GET()
                                .build();

        HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
        System.out.println("Status: " + response.statusCode());
        System.out.println("Body: "   + response.body());
    }
}
