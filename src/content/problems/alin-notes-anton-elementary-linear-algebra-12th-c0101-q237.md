---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q237"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q237.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} g & h & i \\ d & e & f \\ a & b & c \end{vmatrix}$$

## Hint

One interchange of two rows relates this matrix to the given one.

## Solution

Interchanging rows 1 and 3 of $\begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ produces $\begin{bmatrix} g & h & i \\ d & e & f \\ a & b & c \end{bmatrix}$. One interchange multiplies the determinant by $-1$, so

$$\begin{vmatrix} g & h & i \\ d & e & f \\ a & b & c \end{vmatrix} = -(-6) = 6.$$
