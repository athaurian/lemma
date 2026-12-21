---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q240"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q240.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} a + g & b + h & c + i \\ d & e & f \\ g & h & i \end{vmatrix}$$

## Hint

Subtract row 3 from row 1.

## Solution

Apply $R_{1} \leftarrow R_{1} - R_{3}$. Adding a multiple of one row to another does not change the determinant, so

$$\begin{vmatrix} a + g & b + h & c + i \\ d & e & f \\ g & h & i \end{vmatrix} = \begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$
