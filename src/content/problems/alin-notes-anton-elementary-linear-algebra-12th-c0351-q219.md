---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q219"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 219
question_label: "6.4 Exercise 11"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q219.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find parametric equations for all least squares solutions of $Ax = b$, and confirm that all of the solutions have the same error vector.

$$A = \begin{bmatrix} 2 & 1 \\ 4 & 2 \\ -2 & -1 \end{bmatrix}, \quad b = \begin{bmatrix} 3 \\ 2 \\ 1 \end{bmatrix}$$

## Hint

The columns of $A$ are dependent, so the normal equation has infinitely many solutions.

## Solution

$$A^TA = \begin{bmatrix} 24 & 12 \\ 12 & 6 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 12 \\ 6 \end{bmatrix}.$$

The system $24x_1+12x_2 = 12$ reduces to $2x_1+x_2 = 1$, so the parametric form is

$$x_1 = \tfrac12-\tfrac12 t, \quad x_2 = t.$$

For every $t$, $Ax = (1-t+ t, 2-2t+2t, -(1-t)-t)^T = (1, 2, -1)^T$, so the error vector is always

$$b-Ax = (2, 0, 2)^T$$

with error $2\sqrt2$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q219.py` checks the parametric solutions and the constant error vector.
