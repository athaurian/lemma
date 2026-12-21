---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q63.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Use Formula (3) to find the standard matrix for a rotation of $180^\circ$ about the axis determined by the vector $v = (2, 2, 1)$. [Note: Formula (3) requires that the vector defining the axis of rotation have length 1.]

## Hint

Normalize $v$ to $u = (\frac{2}{3}, \frac{2}{3}, \frac{1}{3})$, then use $\cos 180^\circ = -1$ and $\sin 180^\circ = 0$ in Formula (3).

## Solution

The unit vector along the axis is $u = \left( \frac{2}{3}, \frac{2}{3}, \frac{1}{3} \right)$, so $a = \frac{2}{3}$, $b = \frac{2}{3}$, $c = \frac{1}{3}$. With $\cos 180^\circ = -1$ and $\sin 180^\circ = 0$, Formula (3) gives

$$\begin{bmatrix} a^2(2) - 1 & ab(2) & ac(2) \\ ab(2) & b^2(2) - 1 & bc(2) \\ ac(2) & bc(2) & c^2(2) - 1 \end{bmatrix} = \frac{1}{9}\begin{bmatrix} -1 & 8 & 4 \\ 8 & -1 & 4 \\ 4 & 4 & -7 \end{bmatrix}.$$
