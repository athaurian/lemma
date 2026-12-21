---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 103)"
rubric_files: []
has_diagram: false
---

## Problem

Use matrix multiplication to find the image of the nonzero vector $\mathbf{v} = (v_1, v_2)$ when it is rotated about the origin through

(a) a positive angle $\alpha$. (b) a negative angle $-\alpha$.

## Hint

Use $R_\alpha = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$ and replace $\alpha$ by $-\alpha$ for the negative rotation.

## Solution

(a)
$$R_\alpha\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} v_1\cos\alpha - v_2\sin\alpha \\ v_1\sin\alpha + v_2\cos\alpha \end{bmatrix}$$

(b) Since $\cos(-\alpha) = \cos\alpha$ and $\sin(-\alpha) = -\sin\alpha$,
$$R_{-\alpha}\begin{bmatrix} v_1 \\ v_2 \end{bmatrix} = \begin{bmatrix} v_1\cos\alpha + v_2\sin\alpha \\ -v_1\sin\alpha + v_2\cos\alpha \end{bmatrix}.$$
