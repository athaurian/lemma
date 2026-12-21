---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q242"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q242.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} -3a & -3b & -3c \\ d & e & f \\ g - 4d & h - 4e & i - 4f \end{vmatrix}$$

## Hint

Factor $-3$ out of row 1, then add four times row 2 to row 3.

## Solution

Factor $-3$ out of row 1, then apply $R_{3} \leftarrow R_{3} + 4R_{2}$, which does not change the determinant:

$$\begin{vmatrix} -3a & -3b & -3c \\ d & e & f \\ g - 4d & h - 4e & i - 4f \end{vmatrix} = -3\begin{vmatrix} a & b & c \\ d & e & f \\ g - 4d & h - 4e & i - 4f \end{vmatrix} = -3\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -3(-6) = 18.$$
