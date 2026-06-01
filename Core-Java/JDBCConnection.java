// Task 31 - Basic JDBC Connection
import java.sql.*;
import java.util.*;
import java.io.*;
import java.util.stream.*;
class JDBCConnection {
    static final String URL =
    "jdbc:mysql://localhost:3306/event_portal?useSSL=false&allowPublicKeyRetrieval=true";
    static final String USER = "root";
    static final String PASS = "root";

    public static void main(String[] args) {
        try (Connection conn = DriverManager.getConnection(URL, USER, PASS);
             Statement  stmt = conn.createStatement();
             ResultSet  rs   = stmt.executeQuery("SELECT * FROM students")) {

            System.out.println("Connected to database.");
            while (rs.next()) {
                System.out.println("ID: " + rs.getInt("id") + " | Name: " + rs.getString("name"));
            }
        } catch (SQLException e) {
            System.out.println("DB Error: " + e.getMessage());
        }
    }
}
