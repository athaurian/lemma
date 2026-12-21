---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q099"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.1 (Eigenvalues and Eigenvectors)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 99
question_label: "5.1 Exercise 34"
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

Prove: If $\lambda$ is an eigenvalue of $A$, $\mathbf{x}$ is a corresponding eigenvector, and $s$ is a scalar, then $\lambda - s$ is an eigenvalue of $A - sI$ and $\mathbf{x}$ is a corresponding eigenvector.

## Hint

Compute $(A - sI)\mathbf{x}$ and use $A\mathbf{x} = \lambda\mathbf{x}$.

## Solution

Let $A\mathbf{x} = \lambda\mathbf{x}$ with $\mathbf{x} \neq \mathbf{0}$. Then

$$(A - sI)\mathbf{x} = A\mathbf{x} - sI\mathbf{x} = \lambda\mathbf{x} - s\mathbf{x} = (\lambda - s)\mathbf{x}.$$

Since $\mathbf{x} \neq \mathbf{0}$, the vector $\mathbf{x}$ is an eigenvector of $A - sI$ with corresponding eigenvalue $\lambda - s$.
