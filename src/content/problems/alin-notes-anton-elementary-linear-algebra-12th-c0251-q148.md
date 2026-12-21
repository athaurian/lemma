---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q148"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.8 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 148
question_label: "4.8 Exercise 29"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q148.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 289 / book p. 275)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

a. Let
$$A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$
Show that relative to an $xyz$-coordinate system in 3-space the null space of $A$ consists of all points on the $z$-axis and that the column space consists of all points in the $xy$-plane (see the accompanying figure).

b. Find a $3 \times 3$ matrix whose null space is the $x$-axis and whose column space is the $yz$-plane.

![Axes in 3-space with the z-axis marked as the null space and the xy-plane marked as the column space](/diagrams/alin-notes-anton-elementary-linear-algebra-12th-c0251-q148-fig1.svg)

## Hint

Compute $A\mathbf{x} = (x_2, x_1, 0)$ in part (a). In part (b) the matrix must kill exactly the $x$-axis and have columns spanning the $yz$-plane.

## Solution

**a.** For $\mathbf{x} = (x_1, x_2, x_3)$,
$$A\mathbf{x} = (x_2, x_1, 0).$$
This is zero exactly when $x_1 = x_2 = 0$, so the null space is $\{(0, 0, x_3)\}$, the $z$-axis. The columns of $A$ are $(0, 1, 0)$, $(1, 0, 0)$, and $(0, 0, 0)$, which span all vectors of the form $(a, b, 0)$, the $xy$-plane.

**b.** Take
$$B = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Then $B\mathbf{x} = (0, x_2, x_3)$, which is zero exactly when $x_2 = x_3 = 0$, so the null space is the $x$-axis. Its columns span the $yz$-plane.
