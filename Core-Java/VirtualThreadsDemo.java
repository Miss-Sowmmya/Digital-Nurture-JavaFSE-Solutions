// Task 40 – Virtual Threads (Java 21)
import java.util.*;
import java.io.*;
import java.util.stream.*;
import java.util.concurrent.*;
class VirtualThreadsDemo {
    public static void main(String[] args) throws InterruptedException {
        int count = 100_000;
        List<Thread> threads = new ArrayList<>();

        long start = System.currentTimeMillis();

        for (int i = 0; i < count; i++) {
            Thread vt = Thread.ofVirtual().start(() -> {
                // lightweight work
            });
            threads.add(vt);
        }

        for (Thread t : threads) t.join();

        long end = System.currentTimeMillis();
        System.out.println("100,000 virtual threads completed in " + (end - start) + "ms");
    }
}
