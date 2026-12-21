---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 68
question_label: "7.1 Exercise 19"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q68.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Repeat Exercise 18 for a rotation about the $x$-axis.

## Hint

Now the $x$-axis is fixed. Express $e_{y'}$ and $e_{z'}$ in the old basis and project, as in Exercise 18.

## Solution

Looking along the positive $x$-axis toward the origin, a counterclockwise rotation of the axes by $\theta$ gives
$$e_{y'} = \cos\theta\, e_y + \sin\theta\, e_z, \qquad e_{z'} = -\sin\theta\, e_y + \cos\theta\, e_z.$$
For $p = x e_x + y e_y + z e_z$,
$$x' = x, \qquad y' = p\cdot e_{y'} = y\cos\theta + z\sin\theta, \qquad z' = p\cdot e_{z'} = -y\sin\theta + z\cos\theta.$$
Hence
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & \cos\theta & \sin\theta \\ 0 & -\sin\theta & \cos\theta \end{bmatrix}.$$
