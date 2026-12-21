---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q131"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 131
question_label: "4.8 Exercise 12"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q131.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 288 / book p. 274)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–12, a matrix in row echelon form is given. By inspection, find a basis for the row space and for the column space of that matrix.

a. $\begin{bmatrix} 1 & 2 & 4 & 5 \\ 0 & 1 & -3 & 0 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$

b. $\begin{bmatrix} 1 & 2 & -1 & 5 \\ 0 & 1 & 4 & 3 \\ 0 & 0 & 1 & -7 \\ 0 & 0 & 0 & 1 \end{bmatrix}$

## Hint

Count the leading 1's: each nonzero row contributes one basis row, and its column contributes one basis column.

## Solution

**a.** The four nonzero rows form a basis for the row space:
$$\{(1, 2, 4, 5), (0, 1, -3, 0), (0, 0, 1, -3), (0, 0, 0, 1)\}.$$
The leading 1's are in columns $1, 2, 3, 4$, so a basis for the column space is
$$\{(1, 0, 0, 0, 0), (2, 1, 0, 0, 0), (4, -3, 1, 0, 0), (5, 0, -3, 1, 0)\}.$$

**b.** The four nonzero rows form a basis for the row space:
$$\{(1, 2, -1, 5), (0, 1, 4, 3), (0, 0, 1, -7), (0, 0, 0, 1)\}.$$
All four columns contain leading 1's, so a basis for the column space is the four columns of the matrix.
