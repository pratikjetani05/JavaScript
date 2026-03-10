// import javax.lang.model.type.PrimitiveType;

import java.util.Arrays;
import java.util.Scanner;

public class Main{
    // public static void printJava(){
    //     System.out.println("java");
    // }

    // public static void printSum(int a , int b){
    //     int sum  = a + b ;
    //     System.out.println("sum is : " + sum);
    // }

    public static void main(String args[]){
        // write code
        // System.out.println("Hello world");
// ==============================================================================================

        // variablees
        // int a = 10;
        // String name = "Pratik";
        // System.out.println(a);
        // System.out.println(name);

// =================================================================================================================
        
        //Java Types
        // ==> Primitive Types

        //byte, short, int, long, float, double, char, boolean
        // int a = 10;
        // System.out.println(type(a));

        // ==>non - PrimitiveType

        //string
        // String name = "Pratik";
        // System.out.println(name);
        // System.out.println(name.length());
// =============================================================================================================================
        
        //string
        // String name = "Pratik";
        // System.out.println(name);

        // String Oprations 
        // ==>concatenate 
        // String fname = "Pratik";
        // String lname = "Jetani";
        // System.out.println(fname +  " " + lname);

        // ==> charAt
        // String name = "Pratik";
        // System.out.println(name.charAt(4));

        // ==> length
        // String name = "Pratik";
        // System.out.println(name.length());

        // ==> Replace
        // String name = "Pratik Jetani";
        // System.out.println(name.replace("Jetani", "Chaudhary"));

        // ==> Substring
        // String name = "Pratik Jetani";
        // System.out.println(name.substring(5, 11));

// ======================================================================================================================

        // Arrays 
        
        // int[] marks = {97,98,95};also we can add number in aray if we have alredy value
        //    OR 
        // int[] marks = new int[3];
        // marks[0] = 10;
        // marks[1] = 20;
        // marks[2] = 30;
        // System.out.println(marks[0]);


        // array ooprations
        // ==> length 
        // int[] marks = new int[3];
        // marks[0] = 10;
        // marks[1] = 20;
        // marks[2] = 30;
        // System.out.println(marks.length);

        //sort 
        // int[] marks = new int[3];
        // marks[0] = 30;
        // marks[1] = 10;
        // marks[2] = 20;
        // System.out.println(marks[0]);
        // Arrays.sort(marks);
        // System.out.println(marks[0]);


        // ==> Multi-Dimentional Array

        // int[][] marks = {{97,98,95},{97,98,95}}; also we can add number in aray if we have alredy value
            // OR 
        // int[][] marks = new int[3][3];
        // marks[0][0] = 10;
        // marks[0][1] = 20;
        // marks[0][2] = 30;
        // marks[1][0] = 40;
        // marks[1][1] = 50;
        // marks[1][2] = 60;
        // marks[2][0] = 70;
        // marks[2][1] = 80;
        // marks[2][2] = 90;
        // System.out.println(marks[0][0]);
// ==========================================================================================================================

        // Casting - one type to convert another type

        // ==> implicit Casting
        // int a = 10;
        // double b = a;
        // System.out.println(b);

        // ==> Explicit Casting
        // double a = 10.5;
        // int b = (int)a;
        // System.out.println(b);
// ==============================================================================================================================

        // Constants 
        // final float PI = 3.14f;
        // System.out.println(PI);
// ======================================================================================================================================

        // Oprators 

        // ==> Arithmatic oprators
        // int a = 10;
        // int b= 5;
        // System.out.println(a + b);
        // System.out.println(a - b);
        // System.out.println(a * b);
        // System.out.println(a / b);
        // System.out.println(a % b);

        // ==> Assignment oprators
        // int num = 1;
        // num += 10;
        // System.out.println(num);

        // ==> Unary oprators
        // int a = 10;
        // System.out.println(a++);
        // System.out.println(a--);

        // ==> Logical oprators 

        // int a = 10;
        // int b = 5;

        // if (a > b && a > 5) {
        //     System.out.println("a is greater than b");
        // }
        // if (a < b || a > 10) {
        //     System.out.println("a is greater than b");
        // }
        

        // ==> comparison oprators 

        // int a = 10;
        // int b = 5;
        // System.out.println(a > b);
        // System.out.println(a < b);
        // System.out.println(a == b);
        // System.out.println(a != b);
        // System.out.println(a >= b);
        // System.out.println(a <= b);

// ===============================================================================================================

        // Math class 

        // int a = 10;
        // int b = 5;
        // System.out.println(Math.max(a, b));
        // System.out.println(Math.min(a, b));
        // System.out.println(Math.abs(a - b));
        // System.out.println(Math.pow(a, b));
        // System.out.println(Math.sqrt(a));
        // System.out.println(Math.ceil(a));
        // System.out.println(Math.floor(a));
        // System.out.println(Math.random());

// ====================================================================================================================

        // input in java 
        // Scanner sc =  new Scanner(System.in);
        // System.out.println("input your age");
        // int age = sc.nextInt();
        // System.out.println("your age is " + age);

        // System.out.println("input your Name ");
        // String name = sc.next(); // next only take first word of the string 
        // String name  = sc.nextLine(); // nextLine take whole string
        // System.out.println("your name is " + name);

// =======================================================================================================================

        // Conditonal statment 

        // ==> if -  else statment 

        // int a = 10;
        // int b = 5;
        // if(a > b){
        //     System.out.println("a is greater than b");
        // }
        // else{
        //     System.out.println("b is greater than a");
        // }

        // ==> Switch statment

        // int a = 40;
        // switch(a){
        //     case 10:
        //         System.out.println("a is 10");
        //         break;
        //     case 20:
        //         System.out.println("a is 20");
        //         break;
        //     default:
        //         System.out.println("a is not 10 or 20");
        //         break;
        // }

 // ===================================================================================================================================

        // Loops 

        // for loop 
        // for (int i = 0; i < 10; i++){
        //     System.out.println(i);
        // }

        // while loop 
        // int i = 0;
        // while(i < 5){
        //     System.out.println(i);
        //     i++;
        // }

        // do while loop
        // do{
        //     System.out.println(i);
        //     i++;
        // }while(i < 5);

// ==================================================================================================================================

        // Break & Continue 
        
        // int i= 0;
        // while (true) {
        //     if (i == 3) {
        //         i = i+1;
        //         continue; // we have skip that 
                
        //     }
        //     System.out.println(i);
        //     i = i+1;
        //     if (i > 5) {
        //         break; // can not go fauther 
        //     }
        // }

// =================================================================================================================================

        // Exception handling 


        // int[] marks = {95,69,97};
        // try {
        //     System.out.println(marks[5]);
            
        // } catch (Exception e) {
        //     // TODO: handle exception
        //     System.out.println(e);
        // }

// ================================================================================================================================

        // Methods / Functions 

        // ==> void - return nothing
        // ==> return - return something

        // printJava();
        // printJava();
        // printJava();

        // printSum(5, 10);
        
// ======================================================================================================================

        int a = 10;
        int b = 20;
        System.out.println(a + " + " + b + " = " + a + b);


    }
    
}