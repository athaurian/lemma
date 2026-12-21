---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q94"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-ch8supp"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q94.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 522)"
rubric_files: []
has_diagram: false
---

## Problem

(Calculus required) Let $D : P_n \to P_n$ be the differentiation operator $D(p) = p'$. Show that the matrix for $D$ relative to the basis $B = \{1, x, x^2, \ldots, x^n\}$ is

$$\begin{bmatrix} 0 & 1 & 0 & 0 & \cdots & 0 \\ 0 & 0 & 2 & 0 & \cdots & 0 \\ 0 & 0 & 0 & 3 & \cdots & 0 \\ \vdots & \vdots & \vdots & \vdots & & \vdots \\ 0 & 0 & 0 & 0 & \cdots & n \\ 0 & 0 & 0 & 0 & \cdots & 0 \end{bmatrix}.$$

## Hint

The $j$-th column is the coordinate vector of $D(x^{j-1}) = (j-1)x^{j-2}$.

## Solution

For the basis vector $x^k$ ($0 \le k \le n$),

$$D(x^k) = k x^{k-1},$$

with $D(1) = 0$. Hence the column corresponding to $x^k$ has the entry $k$ in the row of $x^{k-1}$ and zeros elsewhere. These entries $1, 2, \ldots, n$ sit on the superdiagonal, and the last column is zero because $D(x^n) = n x^{n-1}$. That is exactly the displayed matrix.
