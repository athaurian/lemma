---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q241"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q241.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} a & b & c \\ 2d & 2e & 2f \\ g + 3a & h + 3b & i + 3c \end{vmatrix}$$

## Hint

Factor $2$ out of row 2, then subtract three times row 1 from row 3.

## Solution

Factor $2$ out of row 2, then apply $R_{3} \leftarrow R_{3} - 3R_{1}$, which does not change the determinant:

$$\begin{vmatrix} a & b & c \\ 2d & 2e & 2f \\ g + 3a & h + 3b & i + 3c \end{vmatrix} = 2\begin{vmatrix} a & b & c \\ d & e & f \\ g + 3a & h + 3b & i + 3c \end{vmatrix} = 2\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = 2(-6) = -12.$$
