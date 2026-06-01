//Task 14 - Array Sum and Average
import java.util.Scanner;
import java.io.*;
import java.util.*;
import java.util.stream.*;
class ArraySumAverage {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("How many elements? ");
        int count = sc.nextInt();
        int[] arr = new int[count];

        for (int i = 0; i < count; i++) {
            System.out.print("Element " + (i + 1) + ": ");
            arr[i] = sc.nextInt();
        }

        int sum = 0;
        for (int val : arr) sum += val;
        System.out.println("Sum: " + sum);
        System.out.println("Average: " + (double) sum / count);
        sc.close();
    }
}

