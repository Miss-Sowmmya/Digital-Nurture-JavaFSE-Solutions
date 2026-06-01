// Task 24 - ArrayList Example
import java.util.*;
import java.util.stream.*;
import java.io.*;
import java.util.ArrayList;
class ArrayListDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        List<String> names = new ArrayList<>();
        System.out.print("How many names to add? ");
        int count = sc.nextInt();
        sc.nextLine();
        for (int i = 0; i < count; i++) {
            System.out.print("Name " + (i + 1) + ": ");
            names.add(sc.nextLine());
        }
        System.out.println("All names: " + names);
        sc.close();
    }
}