---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.4 (Linear Independence)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 2
question_label: "4.4 Exercise 5"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q02.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 251 / book p. 237)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In each part, determine whether the matrices are linearly independent or dependent.

a. $\begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}$, $\begin{bmatrix} 1 & 2 \\ 2 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 2 & 1 \end{bmatrix}$ in $M_{22}$

b. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$ in $M_{23}$

## Hint

Write each matrix as a coordinate vector of its entries and compute the rank of the resulting list.

## Solution

**a.** The coordinate vectors are $(1, 0, 1, 2)$, $(1, 2, 2, 1)$, and $(0, 1, 2, 1)$. The matrix with these as columns has rank $3$, so the three matrices are linearly independent. Indeed, if $c_1 M_1 + c_2 M_2 + c_3 M_3 = 0$, then comparing the $(1,1)$ entries gives $c_1 + c_2 = 0$, the $(1,2)$ entries give $2c_2 + c_3 = 0$, and the $(2,1)$ entries give $c_1 + 2c_2 + 2c_3 = 0$, which forces $c_1 = c_2 = c_3 = 0$.

**b.** The three matrices are $E_{11}$, $E_{13}$, and $E_{22}$, three members of the standard basis of $M_{23}$. They are linearly independent.
