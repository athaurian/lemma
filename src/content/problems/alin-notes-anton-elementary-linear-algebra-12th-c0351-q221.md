---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q221"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 221
question_label: "6.4 Exercise 13"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q221.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 11–14, find parametric equations for all least squares solutions of $Ax = b$, and confirm that all of the solutions have the same error vector.

$$A = \begin{bmatrix} -1 & 3 & 2 \\ 2 & 1 & 3 \\ 0 & 1 & 1 \end{bmatrix}, \quad b = \begin{bmatrix} 7 \\ 0 \\ -7 \end{bmatrix}$$

## Hint

The rank of $A$ is 2, so the normal system has a one-parameter family of solutions.

## Solution

$$A^TA = \begin{bmatrix} 5 & -1 & 4 \\ -1 & 11 & 10 \\ 4 & 10 & 14 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} -7 \\ 14 \\ 7 \end{bmatrix}.$$

Solving $A^TAx = A^Tb$ gives

$$x_1 = -t-\tfrac76, \quad x_2 = \tfrac76-t, \quad x_3 = t.$$

For every $t$, $Ax = \left(\tfrac{14}{3}, -\tfrac76, \tfrac76\right)$ is constant, so the error vector is always

$$b-Ax = \left(\tfrac73, \tfrac76, -\tfrac{49}{6}\right),$$

with error $\sqrt{147/2} = \tfrac{7\sqrt6}{2}$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q221.py` checks the parametric solutions and the constant error vector.
