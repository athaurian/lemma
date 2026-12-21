---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q236"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q236.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} d & e & f \\ g & h & i \\ a & b & c \end{vmatrix}$$

## Hint

Count the row interchanges that turn the given matrix into this one.

## Solution

Starting from $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$, move the first row to the bottom:

$$\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix} \to \begin{bmatrix} d & e & f \\ a & b & c \\ g & h & i \end{bmatrix} \to \begin{bmatrix} d & e & f \\ g & h & i \\ a & b & c \end{bmatrix}.$$

Two interchanges multiply the determinant by $(-1)^{2} = 1$, so the determinant is unchanged. Equivalently, the rows have been shifted cyclically, which is a 3-cycle and hence an even permutation. Therefore

$$\begin{vmatrix} d & e & f \\ g & h & i \\ a & b & c \end{vmatrix} = -6.$$
