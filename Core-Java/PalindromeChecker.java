//Task 16 - Palindrome Checker
import java.util.Scanner;
import java.io.*;
class PalindromeChecker {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String input   = sc.nextLine();
        String cleaned = input.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        String reversed = new StringBuilder(cleaned).reverse().toString();
        System.out.println(input + (cleaned.equals(reversed) ? " is a palindrome." : " is not a palindrome."));
        sc.close();
    }
}