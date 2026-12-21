---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q222"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 222
question_label: "6.4 Exercise 14"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q222.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find parametric equations for all least squares solutions of $Ax = b$, and confirm that all of the solutions have the same error vector.

$$A = \begin{bmatrix} 3 & 2 & -1 \\ 1 & -4 & 3 \\ 1 & 10 & -7 \end{bmatrix}, \quad b = \begin{bmatrix} 2 \\ -2 \\ 1 \end{bmatrix}$$

## Hint

The third row of $A$ is the second minus twice the first, so the normal system is singular.

## Solution

$$A^TA = \begin{bmatrix} 11 & 12 & -7 \\ 12 & 120 & -84 \\ -7 & -84 & 59 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 5 \\ 22 \\ -15 \end{bmatrix}.$$

Solving $A^TAx = A^Tb$ gives

$$x_1 = \tfrac27-\tfrac17t, \quad x_2 = \tfrac{13}{84}+\tfrac57t, \quad x_3 = t.$$

For every $t$, the product $Ax$ is constant, so the error vector is the constant

$$b-Ax = \left(\tfrac56, -\tfrac53, -\tfrac56\right),$$

with error $\sqrt{25/6} = \tfrac{5\sqrt6}{6}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q222.py` checks the parametric solutions and the constant error vector.
