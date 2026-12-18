---
id: dm1-notes-rosen-discrete-math-8e-c0404-q72
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 72
question_label: '5.4 #54'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 2
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q72.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q71
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

54. What is the least number of comparisons needed to order a list of four elements using the quick sort algorithm?

## Hint

The partition step always costs 3 comparisons for four elements. The best split leaves the pivot with one element on one side and two on the other.

## Solution

Let $D(n)$ be the least number of comparisons used by quick sort on a list of $n$ elements:

$$D(n) = (n-1) + \min_{0 \le k \le n-1} \big(D(k) + D(n-1-k)\big), \quad D(1) = D(0) = 0.$$

Partitioning four elements costs 3 comparisons. If the pivot has rank 2 (one element less, two greater) or rank 3 (two less, one greater), the remaining work is $D(2) = 1$. If it has rank 1 or 4, the remaining work is $D(3) = 3$. The minimum is therefore

$$D(4) = 3 + 1 = \boxed{4}.$$

Four is also a lower bound: after the 3 comparisons of the partition, one sublist has at least two elements, which costs at least one more comparison. The answer is **4**.
