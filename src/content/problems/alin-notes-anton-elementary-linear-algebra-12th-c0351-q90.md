---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q90"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.1 (Inner Products)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 90
question_label: "6.1 Exercise 47"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 365 / book p. 351)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that Formula (5), $\langle u, v\rangle = Au \cdot Av$ with $A$ an invertible $n \times n$ matrix, defines an inner product on $R^n$.

## Hint

Use the properties of the dot product and the fact that $A$ is invertible.

## Solution

For all $u, v, w \in R^n$ and scalars $k$:

1. Symmetry: $\langle u,v\rangle = Au\cdot Av = Av\cdot Au = \langle v,u\rangle$.

2. Additivity: $A(u+v) = Au+Av$, so $\langle u+v,w\rangle = (Au+Av)\cdot Aw = \langle u,w\rangle+\langle v,w\rangle$.

3. Homogeneity: $A(ku) = kAu$, so $\langle ku,w\rangle = (kAu)\cdot Aw = k\langle u,w\rangle$.

4. Positivity: $\langle v,v\rangle = Av\cdot Av = \|Av\|^2 \ge 0$, with equality if and only if $Av = 0$, which (since $A$ is invertible) happens if and only if $v = 0$.

Hence all four axioms hold.
