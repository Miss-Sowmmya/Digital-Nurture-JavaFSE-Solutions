// Task 25 - HashMap Example
import java.util.*;
import java.util.stream.*;
import java.io.*;
import java.util.HashMap;
class HashMapDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Map<Integer, String> students = new HashMap<>();
        System.out.print("How many entries? ");
        int count = sc.nextInt();
        sc.nextLine();
        for (int i = 0; i < count; i++) {
            System.out.print("Student ID: ");
            int id = sc.nextInt(); sc.nextLine();
            System.out.print("Student Name: ");
            String name = sc.nextLine();
            students.put(id, name);
        }
        System.out.print("Enter ID to look up: ");
        int lookup = sc.nextInt();
        System.out.println("Found: " + students.getOrDefault(lookup, "No student with that ID."));
        sc.close();
    }
}
