---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q61.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find the standard matrix for the operator $T : R^3 \to R^3$ that performs the stated rotation.

(a) rotates each vector $30^\circ$ counterclockwise about the $z$-axis (looking along the positive $z$-axis toward the origin).

(b) rotates each vector $45^\circ$ clockwise about the $x$-axis (looking along the positive $x$-axis toward the origin).

## Hint

Use the rotation matrices in Table 7 of Section 8.6, replacing $\theta$ by $-\theta$ for a clockwise rotation.

## Solution

(a) With $\theta = 30^\circ$ about the $z$-axis:

$$\begin{bmatrix} \cos 30^\circ & -\sin 30^\circ & 0 \\ \sin 30^\circ & \cos 30^\circ & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} \frac{\sqrt{3}}{2} & -\frac{1}{2} & 0 \\ \frac{1}{2} & \frac{\sqrt{3}}{2} & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

(b) Clockwise means $\theta = -45^\circ$ about the $x$-axis:

$$\begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos(-45^\circ) & -\sin(-45^\circ) \\ 0 & \sin(-45^\circ) & \cos(-45^\circ) \end{bmatrix} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \\ 0 & -\frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{bmatrix}.$$
