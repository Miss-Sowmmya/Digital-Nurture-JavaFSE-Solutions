// Task 35 - TCP Client
import java.net.*;
import java.io.*;
import java.util.Scanner;

public class TCPClient {
    public static void main(String[] args) throws IOException {
        Socket socket = new Socket("localhost", 5000);

        BufferedReader in = new BufferedReader(
                new InputStreamReader(socket.getInputStream()));

        PrintWriter out = new PrintWriter(
                socket.getOutputStream(), true);

        Scanner sc = new Scanner(System.in);

        System.out.println("Connected to server. Type messages:");

        while (sc.hasNextLine()) {
            out.println(sc.nextLine());
            System.out.println("Server: " + in.readLine());
        }

        socket.close();
    }
}