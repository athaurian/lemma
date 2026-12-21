---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q243"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.4 (Best Approximation; Least Squares)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 243
question_label: "6.4 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "false"
  - "true"
  - "true"
  - "false"
  - "true"
  - "false"
  - "true"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 399 / book p. 385)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(h) determine whether the statement is true or false, and justify your answer.

a. If $A$ is an $m \times n$ matrix, then $A^TA$ is a square matrix.

b. If $A^TA$ is invertible, then $A$ is invertible.

c. If $A$ is invertible, then $A^TA$ is invertible.

d. If $Ax = b$ is a consistent linear system, then $A^TAx = A^Tb$ is also consistent.

e. If $Ax = b$ is inconsistent, then $A^TAx = A^Tb$ is also inconsistent.

f. Every linear system has a least squares solution.

g. Every linear system has a unique least squares solution.

h. If $A$ is an $m \times n$ matrix with linearly independent columns and $b$ is in $R^m$, then $Ax = b$ has a unique least squares solution.

## Hint

Recall that $A^TA$ is $n \times n$ and that the normal system is always consistent.

## Solution

a. True. $A^TA$ is $n \times n$.

b. False. $A = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ is $2 \times 1$ and $A^TA = 1$ is invertible, but $A$ is not a square matrix and has no inverse.

c. True. If $Ax = 0$ then $A^TAx = 0$, and invertibility of $A$ forces $x = 0$, so $A^TA$ is invertible by Theorem 6.4.3.

d. True. If $Ax = b$ then multiplying by $A^T$ gives $A^TAx = A^Tb$.

e. False. The normal system is consistent for every $b$ (Theorem 6.4.2).

f. True. Every solution of the consistent normal system is a least squares solution.

g. False. Least squares solutions are unique only when the columns of $A$ are linearly independent (Theorem 6.4.4). For example, if $A$ has dependent columns there are infinitely many.

h. True. Theorem 6.4.4.
