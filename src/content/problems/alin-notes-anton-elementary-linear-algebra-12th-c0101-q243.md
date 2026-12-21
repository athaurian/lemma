---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q243"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q243.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} a & b & c \\ d & e & f \\ 2a & 2b & 2c \end{vmatrix}$$

## Hint

Factor $2$ out of row 3 and look at the remaining rows.

## Solution

Factor $2$ out of row 3:

$$\begin{vmatrix} a & b & c \\ d & e & f \\ 2a & 2b & 2c \end{vmatrix} = 2\begin{vmatrix} a & b & c \\ d & e & f \\ a & b & c \end{vmatrix}.$$

The remaining determinant has two identical rows, so it is zero. Hence the determinant is $2 \cdot 0 = 0$.
