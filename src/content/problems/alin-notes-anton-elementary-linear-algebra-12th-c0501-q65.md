---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q65.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Use Formula (3) to derive the standard matrices for the rotations about the $x$-axis, the $y$-axis, and the $z$-axis through an angle of $90^\circ$ in $R^3$.

## Hint

Take $u = (1,0,0)$, $u = (0,1,0)$, and $u = (0,0,1)$ with $\theta = 90^\circ$.

## Solution

With $\cos 90^\circ = 0$ and $\sin 90^\circ = 1$, Formula (3) gives:

- about the $x$-axis, $u = (1,0,0)$: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{bmatrix}$.
- about the $y$-axis, $u = (0,1,0)$: $\begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}$.
- about the $z$-axis, $u = (0,0,1)$: $\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.

These agree with Table 7 of Section 8.6 evaluated at $\theta = 90^\circ$.
