---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0501-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.6, Exercise Set 8.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0501-es86"
question_number: 37
question_label: "T2"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0501-q71.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 520)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology.

Find the standard matrix for the linear operator on $R^2$ that first reflects each point in the plane about the line through the origin that makes an angle of $27^\circ$ with the positive $x$-axis and then projects the resulting point orthogonally onto the line through the origin that makes an angle of $51^\circ$ with the positive $x$-axis.

## Hint

The reflection about the line at angle $\theta$ has matrix $\begin{bmatrix} \cos 2\theta & \sin 2\theta \\ \sin 2\theta & -\cos 2\theta \end{bmatrix}$, and the orthogonal projection onto the line at angle $\phi$ has matrix $\begin{bmatrix} \cos^2\phi & \cos\phi\sin\phi \\ \cos\phi\sin\phi & \sin^2\phi \end{bmatrix}$. Multiply projection times reflection.

## Solution

With $\theta = 27^\circ$ and $\phi = 51^\circ$:

$$R = \begin{bmatrix} \cos 54^\circ & \sin 54^\circ \\ \sin 54^\circ & -\cos 54^\circ \end{bmatrix}, \quad P = \begin{bmatrix} \cos^2 51^\circ & \cos 51^\circ\sin 51^\circ \\ \cos 51^\circ\sin 51^\circ & \sin^2 51^\circ \end{bmatrix}.$$

The standard matrix is

$$M = PR = \begin{bmatrix} \cos^2 51^\circ & \cos 51^\circ\sin 51^\circ \\ \cos 51^\circ\sin 51^\circ & \sin^2 51^\circ \end{bmatrix}\begin{bmatrix} \cos 54^\circ & \sin 54^\circ \\ \sin 54^\circ & -\cos 54^\circ \end{bmatrix} \approx \begin{bmatrix} 0.628458 & 0.0329361 \\ 0.776081 & 0.0406727 \end{bmatrix}.$$
