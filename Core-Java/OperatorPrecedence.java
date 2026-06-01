// Task 8 - Operator Precedence
import java.util.Scanner;
import java.util.Random;
class OperatorPrecedence {
    public static void main(String[] args) {
        int result1 = 10 + 5 * 2;         // * before +  → 20
        int result2 = (10 + 5) * 2;       // brackets first → 30
        int result3 = 10 + 5 * 2 - 4 / 2; // → 10 + 10 - 2 = 18

        System.out.println("10 + 5 * 2          = " + result1);
        System.out.println("(10 + 5) * 2        = " + result2);
        System.out.println("10 + 5 * 2 - 4 / 2  = " + result3);
    }
}
