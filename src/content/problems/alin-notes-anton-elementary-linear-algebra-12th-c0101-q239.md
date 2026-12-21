---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q239"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.2 (Evaluating Determinants by Row Reduction)"
paper_slug: "alin-anton-12e-es22"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q239.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, evaluate the determinant, given that

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -6.$$

$$\begin{vmatrix} a + d & b + e & c + f \\ -d & -e & -f \\ g & h & i \end{vmatrix}$$

## Hint

Add row 2 to row 1, then take the factor $-1$ out of row 2.

## Solution

Adding row 2 to row 1 does not change the determinant:

$$\begin{vmatrix} a + d & b + e & c + f \\ -d & -e & -f \\ g & h & i \end{vmatrix} = \begin{vmatrix} a & b & c \\ -d & -e & -f \\ g & h & i \end{vmatrix}.$$

Then factor $-1$ out of row 2:

$$= -\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = -(-6) = 6.$$
