---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 36
question_label: "T1"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q70.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

(a) Find the standard matrix for the linear operator on $R^3$ that performs a counterclockwise rotation of $47^\circ$ about the $x$-axis, followed by a counterclockwise rotation of $68^\circ$ about the $y$-axis, followed by a counterclockwise rotation of $33^\circ$ about the $z$-axis.

(b) Find the image of the point $(1, 1, 1)$ under the operator in part (a).

## Hint

The composite matrix is the product $R_z(33^\circ)R_y(68^\circ)R_x(47^\circ)$, with the last rotation on the left.

## Solution

Using the rotation matrices from Table 7 of Section 8.6,

$$M = R_z(33^\circ)R_y(68^\circ)R_x(47^\circ) \approx \begin{bmatrix} 0.314172 & 0.197259 & 0.928647 \\ 0.204025 & 0.941291 & -0.268969 \\ -0.927184 & 0.273970 & 0.255481 \end{bmatrix}.$$

(b) The image of $(1,1,1)$ is

$$M\begin{bmatrix} 1 \\ 1 \\ 1 \end{bmatrix} \approx \begin{bmatrix} 1.44008 \\ 0.876348 \\ -0.397733 \end{bmatrix}.$$
