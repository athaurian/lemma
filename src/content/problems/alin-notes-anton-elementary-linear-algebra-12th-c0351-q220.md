---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q220"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 220
question_label: "6.4 Exercise 12"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q220.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find parametric equations for all least squares solutions of $Ax = b$, and confirm that all of the solutions have the same error vector.

$$A = \begin{bmatrix} 1 & 3 \\ -2 & -6 \\ 3 & 9 \end{bmatrix}, \quad b = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$$

## Hint

The columns are multiples of each other, so the normal system has one independent equation.

## Solution

$$A^TA = \begin{bmatrix} 14 & 42 \\ 42 & 126 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 4 \\ 12 \end{bmatrix},$$

and the normal system reduces to $x_1+3x_2 = \tfrac27$. Hence

$$x_1 = \tfrac27-3t, \quad x_2 = t.$$

For every $t$, $Ax = (\tfrac27, -\tfrac47, \tfrac67)^T$, so the error vector is the constant

$$b-Ax = \left(\tfrac57, \tfrac47, \tfrac17\right)$$

with error $\sqrt{6/7} = \tfrac{\sqrt{42}}{7}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q220.py` checks the parametric solutions and the constant error vector.
