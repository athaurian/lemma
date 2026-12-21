---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q117"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.1 (Real Vector Spaces)"
paper_slug: "alin-anton-12e-es41"
question_number: 117
question_label: "13"
language: "en"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 224)"
rubric_files: []
has_diagram: false
---

## Problem

Verify Axioms 3, 7, 8, and 9 for the vector space given in Example 4.

## Hint

Example 4 is the vector space $M_{22}$ of $2 \times 2$ matrices. Write both sides entrywise and use the corresponding property of real numbers.

## Solution

Let $\mathbf{u} = \begin{bmatrix} u_{11} & u_{12} \\ u_{21} & u_{22} \end{bmatrix}$, and similarly for $\mathbf{v}$ and $\mathbf{w}$.

Axiom 3: the $(i, j)$ entry of $\mathbf{u} + (\mathbf{v} + \mathbf{w})$ is $u_{ij} + (v_{ij} + w_{ij})$, which equals $(u_{ij} + v_{ij}) + w_{ij}$, the $(i, j)$ entry of $(\mathbf{u} + \mathbf{v}) + \mathbf{w}$.

Axiom 7: the $(i, j)$ entry of $k(\mathbf{u} + \mathbf{v})$ is $k(u_{ij} + v_{ij}) = ku_{ij} + kv_{ij}$, the $(i, j)$ entry of $k\mathbf{u} + k\mathbf{v}$.

Axiom 8: the $(i, j)$ entry of $(k + m)\mathbf{u}$ is $(k + m)u_{ij} = ku_{ij} + mu_{ij}$, the $(i, j)$ entry of $k\mathbf{u} + m\mathbf{u}$.

Axiom 9: the $(i, j)$ entry of $k(m\mathbf{u})$ is $k(mu_{ij}) = (km)u_{ij}$, the $(i, j)$ entry of $(km)\mathbf{u}$.

Since the matrices agree entrywise, the axioms hold.
