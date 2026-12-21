---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 145
question_label: "8.2 Exercise 41"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 484 / book p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $A$ be an $n \times n$ matrix such that $\det(A) = 0$, and let $T : \mathbb{R}^{n} \to \mathbb{R}^{n}$ be multiplication by $A$.

a. What can you say about the range of the matrix operator $T$? Give an example that illustrates your conclusion.

b. What can you say about the number of vectors that $T$ maps into $0$?

## Hint

A singular matrix has rank less than $n$ and a nontrivial null space.

## Solution

**a.** Since $A$ is not invertible, $\operatorname{rank}(A) < n$, so the range of $T$ is a proper subspace of $\mathbb{R}^{n}$. For example, $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ has range the $x$-axis.

**b.** The null space of $A$ is nontrivial, so infinitely many vectors are mapped into $0$ (the whole null space, which contains a line at least).
