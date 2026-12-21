---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q139"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-12e-ch1supp"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q139.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 129)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4 the given matrix represents an augmented matrix for a linear system. Write the corresponding set of linear equations for the system, and use Gaussian elimination to solve the linear system. Introduce free parameters as necessary.
$$\begin{bmatrix} 1 & 4 & -1 \\ -2 & -8 & 2 \\ 3 & 12 & -3 \\ 0 & 0 & 0 \end{bmatrix}$$

## Hint

The last column is the right-hand side, so there are two unknowns. Every row is a multiple of the first row, so a free parameter is available.

## Solution

The matrix represents
$$\begin{aligned} x + 4y &= -1 \\ -2x - 8y &= 2 \\ 3x + 12y &= -3 \\ 0 &= 0 \end{aligned}$$

Adding twice the first row to the second, and subtracting three times the first row from the third, turns rows 2 and 3 into zero rows:
$$\begin{bmatrix} 1 & 4 & -1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

The system is equivalent to the single equation $x + 4y = -1$. With $y = t$,
$$x = -1 - 4t, \qquad y = t.$$
The solution set is a line, so there is one free parameter.
