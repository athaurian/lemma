---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q231"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 231
question_label: "6.4 Exercise 23"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q231.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 398 / book p. 384)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 23–24, a $QR$-factorization of $A$ is given. Use it to find the least squares solution of $Ax = b$.

$$A = \begin{bmatrix} 3 & 1 \\ -4 & 1 \end{bmatrix} = \begin{bmatrix} 3/5 & 4/5 \\ -4/5 & 3/5 \end{bmatrix}\begin{bmatrix} 5 & -1/5 \\ 0 & 7/5 \end{bmatrix}, \quad b = \begin{bmatrix} 3 \\ 2 \end{bmatrix}$$

## Hint

For $A = QR$ with independent columns, the least squares solution is $x = R^{-1}Q^Tb$ (Theorem 6.4.6).

## Solution

$$Q^Tb = \begin{bmatrix} 3/5 & -4/5 \\ 4/5 & 3/5 \end{bmatrix}\begin{bmatrix} 3 \\ 2 \end{bmatrix} = \begin{bmatrix} 1/5 \\ 18/5 \end{bmatrix},$$

and solving $Rx = Q^Tb$:

$$\begin{bmatrix} 5 & -1/5 \\ 0 & 7/5 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 1/5 \\ 18/5 \end{bmatrix} \implies x_2 = \frac{18}{7}, \quad 5x_1 = \frac15+\frac{18}{35} = \frac{5}{7} \implies x_1 = \frac17.$$

So $x = \left(\tfrac17, \tfrac{18}{7}\right)$.

## Verification

`pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0351-q231.py` checks the result against the normal equation.
