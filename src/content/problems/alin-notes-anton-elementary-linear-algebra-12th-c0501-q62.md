---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q62.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 27-28, find the standard matrix for the operator $T : R^3 \to R^3$ that performs the stated rotation.

(a) rotates each vector $90^\circ$ counterclockwise about the $y$-axis (looking along the positive $y$-axis toward the origin).

(b) rotates each vector $90^\circ$ clockwise about the positive $z$-axis looking toward the origin.

## Hint

Use the rotation matrices in Table 7 of Section 8.6 with $\theta = 90^\circ$, and $\theta = -90^\circ$ for the clockwise rotation.

## Solution

(a) About the $y$-axis with $\theta = 90^\circ$:

$$\begin{bmatrix} \cos 90^\circ & 0 & \sin 90^\circ \\ 0 & 1 & 0 \\ -\sin 90^\circ & 0 & \cos 90^\circ \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{bmatrix}.$$

(b) Clockwise about the $z$-axis means $\theta = -90^\circ$:

$$\begin{bmatrix} \cos(-90^\circ) & -\sin(-90^\circ) & 0 \\ \sin(-90^\circ) & \cos(-90^\circ) & 0 \\ 0 & 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 0 \\ -1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
