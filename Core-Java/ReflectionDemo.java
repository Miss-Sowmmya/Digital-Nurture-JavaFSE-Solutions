// Task 39 – Reflection in Java
import java.lang.reflect.*;
import java.util.*;
import java.io.*;
import java.util.stream.*;
class ReflectionTarget {
    public void sayHello()              { System.out.println("Hello from ReflectionTarget!"); }
    public int  square(int n)           { return n * n; }
}

class ReflectionDemo {
    public static void main(String[] args) throws Exception {
        Class<?>  clazz   = Class.forName("ReflectionTarget");
        Object    instance = clazz.getDeclaredConstructor().newInstance();

        System.out.println("Methods in ReflectionTarget:");
        for (Method m : clazz.getDeclaredMethods()) {
            System.out.println("  " + m.getName() + " | Params: " + m.getParameterCount());
        }

        // Invoke sayHello dynamically
        Method sayHello = clazz.getMethod("sayHello");
        sayHello.invoke(instance);

        // Invoke square dynamically
        Method square = clazz.getMethod("square", int.class);
        System.out.println("square(5) = " + square.invoke(instance, 5));
    }
}