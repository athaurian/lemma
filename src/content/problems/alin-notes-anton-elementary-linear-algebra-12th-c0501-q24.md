---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.5, Exercise Set 8.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es85"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 506)"
rubric_files: []
has_diagram: false
---

## Problem

If $A$ and $B$ are similar matrices, say $B = P^{-1}AP$, then it follows from Exercise 23 that $A$ and $B$ have the same eigenvalues. Suppose that $\lambda$ is one of the common eigenvalues and $x$ is a corresponding eigenvector of $A$. See if you can find an eigenvector of $B$ corresponding to $\lambda$ (expressed in terms of $\lambda$, $x$, and $P$).

## Hint

Multiply $B$ by $P^{-1}x$ and use $B = P^{-1}AP$ together with $Ax = \lambda x$.

## Solution

Take the vector $P^{-1}x$. Then

$$B(P^{-1}x) = (P^{-1}AP)(P^{-1}x) = P^{-1}A(PP^{-1})x = P^{-1}Ax = P^{-1}(\lambda x) = \lambda(P^{-1}x).$$

Since $x \neq 0$ and $P^{-1}$ is invertible, $P^{-1}x \neq 0$, so $P^{-1}x$ is an eigenvector of $B$ corresponding to $\lambda$.
