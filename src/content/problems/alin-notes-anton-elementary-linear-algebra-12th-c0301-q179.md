---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 179
question_label: "5.3 Exercise 28"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $A$ is a real $n \times n$ matrix and $\mathbf{x}$ is a column vector in $\mathbb{C}^n$, then $\operatorname{Re}(A\mathbf{x}) = A(\operatorname{Re}(\mathbf{x}))$ and $\operatorname{Im}(A\mathbf{x}) = A(\operatorname{Im}(\mathbf{x}))$.

## Hint

Write $\mathbf{x} = \mathbf{p} + i\mathbf{q}$ with $\mathbf{p}$ and $\mathbf{q}$ real, and use that $A$ has real entries.

## Solution

Write $\mathbf{x} = \mathbf{p} + i\mathbf{q}$, where $\mathbf{p} = \operatorname{Re}(\mathbf{x})$ and $\mathbf{q} = \operatorname{Im}(\mathbf{x})$ are real vectors. Since $A$ is real, the $i$-th entry of $A\mathbf{x}$ is

$$(A\mathbf{x})_i = \sum_{j=1}^{n} a_{ij}(p_j + iq_j) = \sum_{j=1}^{n} a_{ij}p_j + i\sum_{j=1}^{n} a_{ij}q_j = (A\mathbf{p})_i + i(A\mathbf{q})_i.$$

Taking real and imaginary parts entry by entry,

$$\operatorname{Re}(A\mathbf{x}) = A\mathbf{p} = A(\operatorname{Re}(\mathbf{x})), \qquad \operatorname{Im}(A\mathbf{x}) = A\mathbf{q} = A(\operatorname{Im}(\mathbf{x})).$$

This is the identity to prove.
