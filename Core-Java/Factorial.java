// Task 11 – Factorial Calculator
import java.util.Scanner;
import java.io.*;
import java.util.*;
import java.util.stream.*;
class Factorial {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a non-negative integer: ");
        int n = sc.nextInt();
        long result = 1;
        for (int i = 2; i <= n; i++) result *= i;
        System.out.println(n + "! = " + result);
        sc.close();
    }
}