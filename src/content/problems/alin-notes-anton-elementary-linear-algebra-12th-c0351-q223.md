---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q223"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 223
question_label: "6.4 Exercise 15"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q223.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 15–16, use Theorem 6.4.2 to find the orthogonal projection of $b$ on the column space of $A$, and check your result using Theorem 6.4.4.

$$A = \begin{bmatrix} 1 & -1 \\ 3 & 2 \\ -2 & 4 \end{bmatrix}, \quad b = \begin{bmatrix} 4 \\ 1 \\ 3 \end{bmatrix}$$

## Hint

The projection is $Ax$ for any least squares solution $x$, and by Theorem 6.4.4 $x = (A^TA)^{-1}A^Tb$.

## Solution

$$A^TA = \begin{bmatrix} 14 & -3 \\ -3 & 21 \end{bmatrix}, \quad A^Tb = \begin{bmatrix} 1 \\ 10 \end{bmatrix},$$

so

$$x = (A^TA)^{-1}A^Tb = \begin{bmatrix} 17/95 \\ 143/285 \end{bmatrix}.$$

The projection is

$$Ax = \begin{bmatrix} -92/285 \\ 439/285 \\ 94/57 \end{bmatrix},$$

which agrees with $b - (b - Ax)$ since the error vector is orthogonal to the columns of $A$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q223.py` checks the least squares solution, the projection, and orthogonality of the error.
