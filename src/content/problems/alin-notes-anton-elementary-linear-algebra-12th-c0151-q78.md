---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

35. Use the fact that

$$21375, \ 38798, \ 34162, \ 40223, \ 79154$$

are all divisible by $19$ to show that

$$\begin{vmatrix} 2 & 1 & 3 & 7 & 5 \\ 3 & 8 & 7 & 9 & 8 \\ 3 & 4 & 1 & 6 & 2 \\ 4 & 0 & 2 & 2 & 3 \\ 7 & 9 & 1 & 5 & 4 \end{vmatrix}$$

is divisible by $19$ without directly evaluating the determinant.

## Hint

Add suitable multiples of the earlier columns to the last column so that it becomes the column of the five given numbers.

## Solution

Let $M$ be the matrix. Replace the fifth column by

$$C_5 \leftarrow C_5 + 10C_4 + 100C_3 + 1000C_2 + 10000C_1.$$

Adding a multiple of one column to another does not change the determinant, so $\det(M)$ equals the determinant of the new matrix. Its fifth column is

$$\begin{bmatrix} 5 + 70 + 300 + 1000 + 20000 \\ 8 + 90 + 7000 + 8000 + 30000 \\ 2 + 60 + 100 + 4000 + 30000 \\ 3 + 20 + 200 + 0 + 40000 \\ 4 + 50 + 100 + 9000 + 70000 \end{bmatrix} = \begin{bmatrix} 21375 \\ 38798 \\ 34162 \\ 40223 \\ 79154 \end{bmatrix}.$$

Each of these numbers is divisible by $19$, so factor $19$ out of the fifth column. The remaining determinant is an integer, hence $\det(M)$ is $19$ times an integer and is divisible by $19$.
