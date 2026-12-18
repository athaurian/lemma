---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q73"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 73
question_label: "5.4 #55"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

55. Determine the worst-case complexity of the quick sort algorithm in terms of the number of comparisons used.

## Hint

In the worst case the pivot is always the smallest or largest element, so each partition removes only the pivot.

## Solution

Let $C(n)$ be the worst-case number of comparisons on $n$ elements. Partitioning costs $n-1$ comparisons and leaves sublists of sizes $k$ and $n-1-k$. The worst case is the most unbalanced split:

$$C(n) = (n-1) + C(n-1), \quad C(1) = 0.$$

Solving the recurrence,

$$C(n) = (n-1) + (n-2) + \dots + 1 = \boxed{\frac{n(n-1)}{2}}.$$

This is $\Theta(n^2)$, so the worst-case complexity is $O(n^2)$ comparisons. The bound is attained for input that is already sorted (increasing or decreasing), where the pivot is always an extreme element.
