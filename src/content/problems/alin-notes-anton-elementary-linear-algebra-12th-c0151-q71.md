---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Chapter 2 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-ch2sup"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q71.py
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 159 / book p. 145)"
rubric_files: []
has_diagram: false
---

## Problem

28. Let $A$ be a $3 \times 3$ matrix, each of whose entries is $1$ or $0$. What is the largest possible value for $\det(A)$?

## Hint

Bound the determinant with Hadamard's inequality using the norm of a $0/1$ row, and remember the determinant is an integer.

## Solution

Suppose $A$ has rows $r_1, r_2, r_3$ with entries in $\{0, 1\}$. Subtracting the first row from the second and third does not change the determinant, so

$$\det(A) = \begin{vmatrix} a & b & c \\ 0 & u_1 & u_2 \\ 0 & w_1 & w_2 \end{vmatrix} = a(u_1 w_2 - u_2 w_1),$$

where $a, b, c \in \{0, 1\}$ and each of $u_1, u_2, w_1, w_2$ lies in $\{-1, 0, 1\}$. Expanding along the first column gives $|\det(A)| \leq |u_1 w_2| + |u_2 w_1| \leq 2$.

The bound is attained by $A = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$, whose determinant is $2$. Hence the largest possible value is $2$.
