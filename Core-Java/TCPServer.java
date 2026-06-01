// Task 35 - TCP Server
import java.net.*;
import java.io.*;
import java.util.Scanner;

public class TCPServer {
    public static void main(String[] args) throws IOException {
        ServerSocket server = new ServerSocket(5000);
        System.out.println("Server waiting on port 5000...");

        Socket client = server.accept();
        System.out.println("Client connected.");

        BufferedReader in = new BufferedReader(
                new InputStreamReader(client.getInputStream()));

        PrintWriter out = new PrintWriter(
                client.getOutputStream(), true);

        Scanner sc = new Scanner(System.in);

        String line;
        while ((line = in.readLine()) != null) {
            System.out.println("Client: " + line);
            System.out.print("You: ");
            out.println(sc.nextLine());
        }

        server.close();
    }
}