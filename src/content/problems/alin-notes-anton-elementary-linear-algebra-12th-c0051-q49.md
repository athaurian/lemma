---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q49"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q49.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

10. Find the inverse of
$$\begin{bmatrix}\cos\theta&\sin\theta\\-\sin\theta&\cos\theta\end{bmatrix}$$

## Hint

The determinant is $\cos^2\theta+\sin^2\theta=1$.

## Solution

$\det=\cos^2\theta+\sin^2\theta=1$, so the inverse is
$$\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix},$$
which is the rotation through $+\theta$ (the original matrix rotates through $-\theta$).
