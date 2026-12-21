---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0001-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra 12th Edition - Section 1.2 Exercise Set"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0001-ex12"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0001-q46.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15–22, solve the given linear system by any method.

$$\begin{aligned} v + 3w - 2x &= 0 \\ 2u + v - 4w + 3x &= 0 \\ 2u + 3v + 2w - x &= 0 \\ -4u - 3v + 5w - 4x &= 0 \end{aligned}$$

## Hint

The first equation has no $u$, so use it to eliminate $v$ from the others, then reduce the remaining system in $u$, $w$, $x$.

## Solution

The augmented matrix (columns $u, v, w, x$) reduces to
$$\begin{bmatrix} 1 & 0 & -\frac{7}{2} & \frac{5}{2} & 0 \\ 0 & 1 & 3 & -2 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$
With $w = s$ and $x = t$: $u = \frac{7s}{2} - \frac{5t}{2}$ and $v = -3s + 2t$.
