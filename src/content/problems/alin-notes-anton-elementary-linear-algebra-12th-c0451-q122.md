---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 8.2 (Compositions and Inverse Transformations)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 122
question_label: "8.2 Exercise 18"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 483 / book p. 469)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 17–18, use matrix inversion to confirm the stated result in $\mathbb{R}^{2}$.

a. The inverse transformation for a reflection about a coordinate axis is a reflection about that axis.

b. The inverse transformation for a reflection about the origin is a reflection about the origin.

## Hint

The matrices are $\begin{bmatrix} \pm 1 & 0 \\ 0 & 1 \end{bmatrix}$ (or the analogous $y$-axis form) and $-I$.

## Solution

**a.** A reflection about a coordinate axis has matrix $\operatorname{diag}(\pm 1, \mp 1)$ with entries $\pm 1$ on the diagonal. Its inverse is again the same diagonal matrix, since each diagonal entry is its own reciprocal, so it is the same reflection.

**b.** The reflection about the origin has matrix $-I$, and $(-I)^{-1} = -I$, so it is again the reflection about the origin.
