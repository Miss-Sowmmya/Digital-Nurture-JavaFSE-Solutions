//Task 13 - Recursive Fibonacci
import java.util.Scanner;
import java.io.*;
import java.util.*;
import java.util.stream.*;
class Fibonacci {
    static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter position n: ");
        int n = sc.nextInt();
        System.out.println("Fibonacci(" + n + ") = " + fibonacci(n));
        sc.close();
    }
}
