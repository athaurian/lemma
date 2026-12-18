---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q69"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 69
question_label: "5.4 #51"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q69.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

51. Let $a_1, a_2, \dots, a_n$ be a list of $n$ distinct real numbers. How many comparisons are needed to form two sublists from this list, the first containing elements less than $a_1$ and the second containing elements greater than $a_1$?

## Hint

Each element other than the pivot is compared once with the pivot.

## Solution

Each of $a_2, \dots, a_n$ is compared once with $a_1$ to decide whether it belongs to the first or the second sublist. That is $\boxed{n-1}$ comparisons, so $O(n)$ in total.
