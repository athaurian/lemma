---
id: dm1-notes-rosen-discrete-math-8e-c0404-q71
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 71
question_label: '5.4 #53'
points: null
language: en
topics:
- counting-rules
- functions-and-sequences
difficulty: 2
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q71.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q72
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q72
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

53. What is the largest number of comparisons needed to order a list of four elements using the quick sort algorithm?

## Hint

The worst case is the most unbalanced split, where the pivot is always the smallest or the largest element.

## Solution

Let $C(n)$ be the largest number of comparisons used by quick sort on a list of $n$ elements. Partitioning a list of $n$ elements uses $n-1$ comparisons and produces sublists of sizes $k$ and $n-1-k$ for some $k$ depending on the pivot's rank. Hence

$$C(n) = (n-1) + \max_{0 \le k \le n-1} \big(C(k) + C(n-1-k)\big), \quad C(1) = C(0) = 0.$$

The maximum is attained at the most unbalanced split, so $C(n) = (n-1) + C(n-1)$, which gives $C(2) = 1$, $C(3) = 2 + 1 = 3$, and

$$C(4) = 3 + C(3) = 3 + 3 = \boxed{6}.$$

This is achieved, for example, when the input is already sorted, so the pivot is always the smallest element. The answer is **6**.
