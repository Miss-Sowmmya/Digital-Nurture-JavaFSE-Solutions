// Task 26 - Thread Creation
import java.util.*;
import java.util.stream.*;
import java.io.*;
import java.util.HashMap;
class MyThread extends Thread {
    private String message;
    MyThread(String message) { this.message = message; }

    @Override
    public void run() {
        for (int i = 0; i < 5; i++) {
            System.out.println(message + " [" + i + "]");
        }
    }
}

class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        MyThread t1 = new MyThread("Thread-1");
        MyThread t2 = new MyThread("Thread-2");
        t1.start();
        t2.start();
        t1.join();
        t2.join();
    }
}
