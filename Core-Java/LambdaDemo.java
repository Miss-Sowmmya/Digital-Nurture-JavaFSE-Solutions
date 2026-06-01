// Task 27 - Lambda Expressions
import java.util.*;
import java.util.stream.*;
import java.io.*;
class LambdaDemo {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>(Arrays.asList("Zara", "Alice", "Mike", "Bob"));
        names.sort((a, b) -> a.compareTo(b));
        System.out.println("Sorted: " + names);
    }
}
