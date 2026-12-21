---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q100"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 100
question_label: "5.1 Exercise 35"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 314 / book p. 300)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove: If $\lambda$ is an eigenvalue of $A$ and $\mathbf{x}$ is a corresponding eigenvector, then $s\lambda$ is an eigenvalue of $sA$ for every scalar $s$ and $\mathbf{x}$ is a corresponding eigenvector.

## Hint

Compute $(sA)\mathbf{x}$ and use $A\mathbf{x} = \lambda\mathbf{x}$.

## Solution

Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$. Then

$$(sA)\mathbf{x} = s(A\mathbf{x}) = s(\lambda\mathbf{x}) = (s\lambda)\mathbf{x}.$$

Since $\mathbf{x} \neq \mathbf{0}$, the vector $\mathbf{x}$ is an eigenvector of $sA$ with corresponding eigenvalue $s\lambda$.
