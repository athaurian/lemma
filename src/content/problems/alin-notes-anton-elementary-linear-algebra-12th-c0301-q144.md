---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q144"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.2 (Diagonalization)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 144
question_label: "5.2 Exercise 38"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 324 / book p. 310)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

We know from Table 1 that similar matrices, $A$ and $B$, have the same eigenvalues. However, it is not true that those eigenvalues have the same corresponding eigenvectors for the two matrices. Prove that if $B = P^{-1}AP$, and $\mathbf{v}$ is an eigenvector of $B$ corresponding to the eigenvalue $\lambda$, then $P\mathbf{v}$ is the eigenvector of $A$ corresponding to $\lambda$.

## Hint

Start from $B\mathbf{v} = \lambda\mathbf{v}$ and substitute $B = P^{-1}AP$.

## Solution

Let $\mathbf{v}$ be an eigenvector of $B$ corresponding to $\lambda$, so

$$B\mathbf{v} = \lambda\mathbf{v}, \qquad \mathbf{v} \neq \mathbf{0}.$$

Since $B = P^{-1}AP$,

$$P^{-1}AP\mathbf{v} = \lambda\mathbf{v}.$$

Multiplying both sides on the left by $P$,

$$A(P\mathbf{v}) = \lambda(P\mathbf{v}).$$

Since $P$ is invertible and $\mathbf{v} \neq \mathbf{0}$, we have $P\mathbf{v} \neq \mathbf{0}$. Therefore $P\mathbf{v}$ is an eigenvector of $A$ corresponding to the eigenvalue $\lambda$.
