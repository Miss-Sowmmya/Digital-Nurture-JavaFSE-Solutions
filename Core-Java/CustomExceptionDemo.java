// Task 21 - Custom Exception
import java.util.*;
import java.util.stream.*;
import java.io.*;
class InvalidAgeException extends Exception {
    InvalidAgeException(String msg) { super(msg); }
}

class CustomExceptionDemo {
    static void checkAge(int age) throws InvalidAgeException {
        if (age < 18) throw new InvalidAgeException("Age " + age + " is invalid. Must be 18 or above.");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter your age: ");
        int age = sc.nextInt();
        try {
            checkAge(age);
            System.out.println("Access granted.");
        } catch (InvalidAgeException e) {
            System.out.println("Error: " + e.getMessage());
        }
        sc.close();
    }
}
