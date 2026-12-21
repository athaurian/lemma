---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q82.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 521)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T : M_{22} \to M_{22}$ be the linear operator defined by

$$T(X) = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}X + X\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix}.$$

Find the rank and nullity of $T$.

## Hint

Write $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ and compute $T(X)$ entry by entry.

## Solution

Let $X = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Then

$$\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{bmatrix} a + c & b + d \\ 0 & 0 \end{bmatrix}, \quad \begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} b & b \\ d & d \end{bmatrix},$$

so

$$T(X) = \begin{bmatrix} a + b + c & 2b + d \\ d & d \end{bmatrix}.$$

The kernel consists of those $X$ with $d = 0$, $2b + d = 0$, and $a + b + c = 0$, that is, $b = d = 0$ and $c = -a$:

$$\ker(T) = \left\{ \begin{bmatrix} a & 0 \\ -a & 0 \end{bmatrix} : a \in R \right\},$$

which is one-dimensional, so $\operatorname{nullity}(T) = 1$. Since $M_{22}$ is four-dimensional, the dimension theorem gives $\operatorname{rank}(T) = 4 - 1 = 3$. Indeed the image is spanned by $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $\begin{bmatrix} 1 & 2 \\ 0 & 0 \end{bmatrix}$, and $\begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}$.
