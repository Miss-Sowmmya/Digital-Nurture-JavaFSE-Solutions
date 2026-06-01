// Task 37 – Using javap to Inspect Bytecode
import java.util.Scanner;
import java.io.*;
import java.util.*;
import java.util.stream.*;
class SimpleClass {
    int add(int a, int b) { return a + b; }

    public static void main(String[] args) {
        SimpleClass obj = new SimpleClass();
        System.out.println(obj.add(3, 4));
        // After compiling, run: javap -c SimpleClass
    }
}