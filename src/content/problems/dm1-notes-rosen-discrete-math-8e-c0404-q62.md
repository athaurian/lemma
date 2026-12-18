---
id: "dm1-notes-rosen-discrete-math-8e-c0404-q62"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)"
paper_slug: "dm1-rosen-8e-c0404"
question_number: 62
question_label: "5.4 #44"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q62.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

44. Use a merge sort to sort 4, 3, 2, 5, 1, 8, 7, 6 into increasing order. Show all the steps used by the algorithm.

## Hint

Split the list in half repeatedly until every sublist has one element, then merge pairs of sorted sublists bottom-up.

## Solution

Splitting (top-down):

- $[4,3,2,5,1,8,7,6]$
  - $[4,3,2,5]$
    - $[4,3]$
      - $[4]$, $[3]$
    - $[2,5]$
      - $[2]$, $[5]$
  - $[1,8,7,6]$
    - $[1,8]$
      - $[1]$, $[8]$
    - $[7,6]$
      - $[7]$, $[6]$

Merging (bottom-up):

- $[4]$ and $[3]$ merge to $[3,4]$
- $[2]$ and $[5]$ merge to $[2,5]$
- $[3,4]$ and $[2,5]$ merge to $[2,3,4,5]$
- $[1]$ and $[8]$ merge to $[1,8]$
- $[7]$ and $[6]$ merge to $[6,7]$
- $[1,8]$ and $[6,7]$ merge to $[1,6,7,8]$
- $[2,3,4,5]$ and $[1,6,7,8]$ merge to $\boxed{[1,2,3,4,5,6,7,8]}$

For example, the last merge compares $2$ with $1$ and takes $1$, then $2$ with $6$ and takes $2$, then $3$ with $6$ and takes $3$, then $4$ with $6$ and takes $4$, then $5$ with $6$ and takes $5$, and finally appends $6, 7, 8$.
