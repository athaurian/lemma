---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q136"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 9.2, Exercise Set 9.2"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es92"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 541)"
rubric_files: []
has_diagram: false
---

## Problem

(For readers familiar with proof by induction) Let $A$ be an $n \times n$ matrix, let $x_0$ be a nonzero vector in $R^n$, and define the sequence $x_1, x_2, \ldots, x_k, \ldots$ by

$$x_1 = \frac{Ax_0}{\max(Ax_0)}, x_2 = \frac{Ax_1}{\max(Ax_1)}, \ldots, x_k = \frac{Ax_{k-1}}{\max(Ax_{k-1})}, \ldots$$

Prove by induction that

$$x_k = \frac{A^kx_0}{\max(A^kx_0)}.$$

## Hint

For the induction step, substitute the induction hypothesis into the definition of $x_{k+1}$ and use that $\max(cv) = c\max(v)$ for $c > 0$.

## Solution

Base case $k = 1$: $x_1 = Ax_0/\max(Ax_0)$ by definition.

Induction step: assume $x_k = A^kx_0/\max(A^kx_0)$. Then

$$x_{k+1} = \frac{Ax_k}{\max(Ax_k)} = \frac{A\left( \frac{A^kx_0}{\max(A^kx_0)} \right)}{\max\left( A\left( \frac{A^kx_0}{\max(A^kx_0)} \right) \right)} = \frac{\frac{A^{k+1}x_0}{\max(A^kx_0)}}{\frac{\max(A^{k+1}x_0)}{\max(A^kx_0)}} = \frac{A^{k+1}x_0}{\max(A^{k+1}x_0)},$$

where we used that $\max(cv) = c\max(v)$ for the positive scalar $c = 1/\max(A^kx_0)$. This completes the induction.
