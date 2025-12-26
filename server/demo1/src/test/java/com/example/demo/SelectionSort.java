package com.example.demo;

import java.util.Arrays;

public class SelectionSort {
    public static void main(String[] args) {
        int[] arr = {3, 6, 4, 2, 11, 10, 5};
        sort(arr);
        System.out.println(Arrays.toString(arr));
    }

    public static void sort(int[] arr) {
        int length = arr.length;
        for (int i = 0; i < length - 1; i++) {
            int minValIndex = i;

            for (int j = minValIndex + 1; j < length; j++) {
                if (arr[minValIndex] > arr[j]) {
                    minValIndex = j;
                }
            }

            int temp = arr[minValIndex];
            arr[minValIndex] = arr[i];
            arr[i] = temp;
        }
    }
}
