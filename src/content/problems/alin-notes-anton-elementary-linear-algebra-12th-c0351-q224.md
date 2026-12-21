---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q224"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 224
question_label: "6.4 Exercise 16"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q224.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, use Theorem 6.4.2 to find the orthogonal projection of $b$ on the column space of $A$, and check your result using Theorem 6.4.4.

$$A = \begin{bmatrix} 5 & 1 & -4 \\ -1 & 4 & 5 \\ 1 & 3 & 2 \\ 1 & 2 & 4 \end{bmatrix}, \quad b = \begin{bmatrix} -1 \\ 0 \\ 1 \\ 2 \end{bmatrix}$$

## Hint

Solve the normal equation, then compute $Ax$.

## Solution

$$A^TA = \begin{bmatrix} 28 & 6 & -19 \\ 6 & 30 & 30 \\ -19 & 30 & 61 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} -2 \\ 6 \\ 14 \end{bmatrix},$$

and

$$x = (A^TA)^{-1}A^Tb = \begin{bmatrix} 24/49 \\ -27/49 \\ 32/49 \end{bmatrix}.$$

The projection is

$$Ax = \begin{bmatrix} -5/7 \\ 4/7 \\ 1/7 \\ 2 \end{bmatrix},$$

and $b - Ax = (-2/7,-4/7,6/7,0)$ is orthogonal to the columns of $A$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q224.py` checks the least squares solution, the projection, and orthogonality of the error.
