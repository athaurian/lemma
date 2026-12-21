---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_A : R^2 \to R^2$ be multiplication by
$$A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$$
and let $\mathbf{e}_1$ and $\mathbf{e}_2$ be the standard basis vectors for $R^2$. Find the following vectors by inspection.

(a) $T_A(k\mathbf{e}_1)$
(b) $T_A(k\mathbf{e}_1 + l\mathbf{e}_2)$

## Hint

$T_A(\mathbf{e}_j)$ is the $j$th column of $A$.

## Solution

(a) $T_A(k\mathbf{e}_1) = kT_A(\mathbf{e}_1) = k\begin{bmatrix} a \\ c \end{bmatrix} = \begin{bmatrix} ka \\ kc \end{bmatrix}$.

(b) By linearity,
$$T_A(k\mathbf{e}_1 + l\mathbf{e}_2) = k\begin{bmatrix} a \\ c \end{bmatrix} + l\begin{bmatrix} b \\ d \end{bmatrix} = \begin{bmatrix} ka + lb \\ kc + ld \end{bmatrix}.$$
