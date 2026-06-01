// Task 10 - Number Guessing Game
import java.util.Scanner;
import java.util.Random;
class NumberGuessingGame {
    public static void main(String[] args) {
        Random rand   = new Random();
        Scanner sc    = new Scanner(System.in);
        int target    = rand.nextInt(100) + 1;
        int guess     = 0;

        System.out.println("Guess the number between 1 and 100:");

        while (guess != target) {
            System.out.print("Your guess: ");
            guess = sc.nextInt();
            if      (guess < target) System.out.println("Too low!");
            else if (guess > target) System.out.println("Too high!");
            else                     System.out.println("Correct!");
        }
        sc.close();
    }
}
