---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q30.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

30. Let $0$ denote a $2\times2$ matrix, each of whose entries is zero.

(a) Is there a $2\times2$ matrix $A$ such that $A\neq0$ and $AA=0$? Justify your answer.

(b) Is there a $2\times2$ matrix $A$ such that $A\neq0$ and $AA=A$? Justify your answer.

## Hint

Try simple matrices with one nonzero entry, and check the products directly.

## Solution

(a) Yes. For $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ we have $A\neq0$ but $A^2=\begin{bmatrix}0&0\\0&0\end{bmatrix}=0$. (Such a nonzero matrix with $A^2=0$ is called nilpotent.)

(b) Yes. For $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ we have $A\neq0$ and $A^2=\begin{bmatrix}1&0\\0&0\end{bmatrix}=A$. (Such matrices are called idempotent.)
