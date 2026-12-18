---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q64"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 64
question_label: "5.4 #46"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "counting-rules"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q64.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

46. How many comparisons are required to merge these pairs of lists using Algorithm 10?

a) 1, 3, 5, 7, 9; 2, 4, 6, 8, 10

b) 1, 2, 3, 4, 5; 6, 7, 8, 9, 10

c) 1, 5, 6, 7, 8; 2, 3, 4, 9, 10

## Hint

Algorithm 10 compares the two front elements and removes the smaller one. Count the comparisons until one list becomes empty, then the rest is appended.

## Solution

a) The lists alternate: $1<2$, $3<4$, $5<6$, $7<8$, $9<10$. Nine comparisons move nine elements, leaving only $10$, which is appended. **9 comparisons.**

b) Every element of the first list is smaller than every element of the second: $1<6$, $2<6$, $3<6$, $4<6$, $5<6$. After five comparisons the first list is empty and $6,7,8,9,10$ are appended. **5 comparisons.**

c) The comparisons are $1<2$, $5>2$, $5>3$, $5>4$, $5<9$, $6<9$, $7<9$, $8<9$. After eight comparisons the first list is empty and $9,10$ are appended. **8 comparisons.**

As a check, Algorithm 10 never uses more than $m+n-1$ comparisons for lists of sizes $m$ and $n$, which here is $9$.
