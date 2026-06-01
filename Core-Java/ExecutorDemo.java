// Task 41 – Executor Service and Callable
import java.util.concurrent.*;
import java.util.*;
import java.io.*;
import java.util.stream.*;
class ExecutorDemo {
    public static void main(String[] args) throws InterruptedException, ExecutionException {
        ExecutorService executor = Executors.newFixedThreadPool(3);

        List<Callable<Integer>> tasks = List.of(
            () -> { System.out.println("Task 1 running"); return 1 * 10; },
            () -> { System.out.println("Task 2 running"); return 2 * 10; },
            () -> { System.out.println("Task 3 running"); return 3 * 10; }
        );

        List<Future<Integer>> futures = tasks.stream()
                                             .map(executor::submit)
                                             .toList();

        for (Future<Integer> f : futures) {
            System.out.println("Result: " + f.get());
        }

        executor.shutdown();
    }
}
