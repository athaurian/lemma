---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q202"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q202.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

39. Find an upper triangular matrix that satisfies

$$A^3=\begin{bmatrix}1&30\\0&-8\end{bmatrix}$$

## Hint

Write $A=\begin{bmatrix}a&b\\0&c\end{bmatrix}$ and compute $A^3$ in terms of $a$, $b$ and $c$.

## Solution

Let $A=\begin{bmatrix}a&b\\0&c\end{bmatrix}$. Then

$$A^2=\begin{bmatrix}a^2&ab+bc\\0&c^2\end{bmatrix},\qquad A^3=\begin{bmatrix}a^3&a^2b+abc+bc^2\\0&c^3\end{bmatrix}$$

Comparing with the given matrix gives $a^3=1$ and $c^3=-8$, so $a=1$ and $c=-2$ (real cube roots are unique). The $(1,2)$ entry is then

$$b(a^2+ac+c^2)=b(1-2+4)=3b=30$$

so $b=10$. Therefore

$$A=\begin{bmatrix}1&10\\0&-2\end{bmatrix}$$
