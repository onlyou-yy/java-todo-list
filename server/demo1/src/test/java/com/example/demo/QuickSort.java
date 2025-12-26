package com.example.demo;

import java.util.Arrays;

public class QuickSort {
    public static void main(String[] args) {
        int[] arr = {3, 6, 4, 2, 11, 10, 5};
//        int[] arr = {2, 3, 1};
        sort(arr, 0, arr.length - 1);
        System.out.println(Arrays.toString(arr));
    }

    public static int findPivot(int[] arr, int left, int right) {
        int center = Math.floorDiv((left + right), 2);
        if (arr[left] > arr[center]) {
            swap(arr, left, center);
        }
        if (arr[center] > arr[right]) {
            swap(arr, center, right);
        }
        if (arr[left] > arr[center]) {
            swap(arr, left, center);
        }
        swap(arr, left, right - 1);
        return right - 1;
    }

    public static void sort(int[] arr, int left, int right) {
        if (left >= right) return;
        int leftIndex = left;
        int rightIndex = right;
        int pivot = findPivot(arr, left, right);
        while (leftIndex < rightIndex) {
            while (leftIndex < rightIndex && arr[leftIndex] <= arr[pivot]) {
                leftIndex++;
            }
            while (leftIndex < rightIndex && arr[rightIndex] >= arr[pivot]) {
                rightIndex--;
            }
            if (leftIndex < rightIndex) {
                swap(arr, leftIndex, rightIndex);
            }
        }
        swap(arr, leftIndex, pivot);
        sort(arr, left, leftIndex - 1);
        sort(arr, leftIndex + 1, right);
    }

    public static void swap(int[] arr, int low, int high) {
        int temp = arr[low];
        arr[low] = arr[high];
        arr[high] = temp;
    }
}
