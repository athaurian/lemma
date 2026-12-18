---
id: dm1-notes-rosen-discrete-math-8e-c0404-q68
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 68
question_label: '5.4 #50'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q68.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q70
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q70
---

## Problem

The quick sort is an efficient algorithm. To sort $a_1, a_2, \dots, a_n$, this algorithm begins by taking the first element $a_1$ and forming two sublists, the first containing those elements that are less than $a_1$, in the order they arise, and the second containing those elements greater than $a_1$, in the order they arise. Then $a_1$ is put at the end of the first sublist. This procedure is repeated recursively for each sublist, until all sublists contain one item. The ordered list of $n$ items is obtained by combining the sublists of one item in the order they occur.

50. Sort 3, 5, 7, 8, 1, 9, 2, 4, 6 using the quick sort.

## Hint

Use the first element of each sublist as pivot, and keep the relative order of the elements in each sublist.

## Solution

Pivot $3$: less than $3$ is $[1,2]$, greater is $[5,7,8,9,4,6]$, so the list becomes $[1,2]\,3\,[5,7,8,9,4,6]$.

- Pivot $1$: less is $[]$, greater is $[2]$, giving $[1,2]$.
- Pivot $5$: less is $[4]$, greater is $[7,8,9,6]$, giving $[4]\,5\,[7,8,9,6]$.
  - Pivot $7$: less is $[6]$, greater is $[8,9]$, giving $[6]\,7\,[8,9]$.
    - Pivot $8$: less is $[]$, greater is $[9]$, giving $[8,9]$.

Combining the sublists in order yields

$$\boxed{1, 2, 3, 4, 5, 6, 7, 8, 9}.$$
