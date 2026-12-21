---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q93"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.6 (Dimension)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 93
question_label: "4.6 True-False Exercises (TF)"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice:
  - "true"
  - "true"
  - "false"
  - "true"
  - "true"
  - "true"
  - "true"
  - "true"
  - "true"
  - "false"
  - "false"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 269 / book p. 255)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

TF. In parts (a)–(k) determine whether the statement is true or false, and justify your answer.

a. The zero vector space has dimension zero.

b. There is a set of 17 linearly independent vectors in $\mathbb{R}^{17}$.

c. There is a set of 11 vectors that span $\mathbb{R}^{17}$.

d. Every linearly independent set of five vectors in $\mathbb{R}^5$ is a basis for $\mathbb{R}^5$.

e. Every set of five vectors that spans $\mathbb{R}^5$ is a basis for $\mathbb{R}^5$.

f. Every set of vectors that spans $\mathbb{R}^n$ contains a basis for $\mathbb{R}^n$.

g. Every linearly independent set of vectors in $\mathbb{R}^n$ is contained in some basis for $\mathbb{R}^n$.

h. There is a basis for $M_{22}$ consisting of invertible matrices.

i. If $A$ has size $n \times n$ and $I_n, A, A^2, \ldots, A^{n^2}$ are distinct matrices, then $\{I_n, A, A^2, \ldots, A^{n^2}\}$ is a linearly dependent set.

j. There are at least two distinct three-dimensional subspaces of $P_2$.

k. There are only three distinct two-dimensional subspaces of $P_2$.

## Hint

Use Theorem 4.6.4 (n vectors in an n-dimensional space), Theorem 4.6.5 (reducing and enlarging to bases), and the fact that $P_2$ is three-dimensional.

## Solution

**a. True.** The zero vector space has the empty set as a basis, so its dimension is $0$ by definition.

**b. True.** The standard basis $\mathbf{e}_1, \ldots, \mathbf{e}_{17}$ is a set of 17 linearly independent vectors.

**c. False.** A spanning set for $\mathbb{R}^{17}$ must contain at least 17 vectors (Theorem 4.6.2(b)).

**d. True.** Five linearly independent vectors in the five-dimensional space $\mathbb{R}^5$ form a basis (Theorem 4.6.4).

**e. True.** Five vectors that span $\mathbb{R}^5$ are necessarily independent (Theorem 4.6.4), hence a basis.

**f. True.** By Theorem 4.6.5(a) a spanning set can be reduced to a basis.

**g. True.** By Theorem 4.6.5(b) an independent set can be enlarged to a basis.

**h. True.** For example $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, $\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$, $\begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$, $\begin{bmatrix} 0 & 1 \\ 1 & 1 \end{bmatrix}$ are invertible and linearly independent (see Exercise 28 of Section 4.5).

**i. True.** The space of $n \times n$ matrices has dimension $n^2$, so any $n^2 + 1$ matrices are linearly dependent.

**j. False.** $P_2$ is three-dimensional, so its only three-dimensional subspace is $P_2$ itself.

**k. False.** $P_2 \cong \mathbb{R}^3$ has infinitely many two-dimensional subspaces (one for each plane through the origin).
