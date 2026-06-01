// Task 7 - Type Casting 
import java.util.Scanner;
import java.util.Random;
class TypeCasting {
    public static void main(String[] args) {
        double d = 9.87;
        int    i = (int) d;           // double → int
        System.out.println("double: " + d + " → int: " + i);

        int    x = 42;
        double y = (double) x;        // int → double
        System.out.println("int: " + x + " → double: " + y);
    }
}