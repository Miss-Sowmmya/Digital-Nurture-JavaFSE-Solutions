// Task 30 - Pattern Matching for switch (Java 21)
import java.util.*;
import java.util.stream.*;
import java.io.*;
class PatternMatchingDemo {
    static String describe(Object obj) {
        return switch (obj) {
            case Integer i -> "Integer: " + i;
            case String  s -> "String: \"" + s + "\"";
            case Double  d -> "Double: " + d;
            case null      -> "null value";
            default        -> "Unknown type: " + obj.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(42));
        System.out.println(describe("Hello"));
        System.out.println(describe(3.14));
        System.out.println(describe(null));
        System.out.println(describe(true));
    }
}
