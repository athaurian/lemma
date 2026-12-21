---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q24.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 52)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, solve the matrix equation for $a$, $b$, $c$, and $d$.

24. $\begin{bmatrix}a-b&b+a\\3d+c&2d-c\end{bmatrix}=\begin{bmatrix}8&1\\7&6\end{bmatrix}$

## Hint

Each entry gives one linear equation, and the equations separate into a pair for $a,b$ and a pair for $c,d$.

## Solution

Equating entries: $a-b=8$, $a+b=1$, $3d+c=7$, $2d-c=6$.

Adding the first two gives $2a=9$, so $a=\tfrac92$ and $b=-\tfrac72$. Adding the last two gives $5d=13$, so $d=\tfrac{13}{5}$ and $c=7-\tfrac{39}{5}=-\tfrac45$.

Thus $a=\tfrac92$, $b=-\tfrac72$, $c=-\tfrac45$, $d=\tfrac{13}{5}$.
