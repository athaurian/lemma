---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.7 (Row Space, Column Space, and Null Space)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 23
question_label: "4.7 Exercise 23"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

(a) Let

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

Show that relative to an $xyz$-coordinate system in 3-space the null space of $A$ consists of all points on the $z$-axis and that the column space consists of all points in the $xy$-plane (see the accompanying figure).

![The z-axis as the null space of A and the xy-plane as its column space](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q23-fig1.svg)

(b) Find a $3 \times 3$ matrix whose null space is the $x$-axis and whose column space is the $yz$-plane.

## Hint

Compute $A\mathbf{x} = (x_2, x_1, 0)$ and read off the conditions for it to vanish, and the set of all possible values.

## Solution

**(a)** Writing $\mathbf{x} = (x_1, x_2, x_3)$,

$$A\mathbf{x} = \begin{bmatrix} x_2 \\ x_1 \\ 0 \end{bmatrix}.$$

This vanishes exactly when $x_1 = x_2 = 0$, with $x_3$ arbitrary, which is precisely the $z$-axis.

As $\mathbf{x}$ ranges over $\mathbb{R}^3$, $A\mathbf{x} = (x_2, x_1, 0)$ ranges over all vectors of the form $(u, v, 0)$, which is precisely the $xy$-plane. Equivalently, the column space is spanned by the columns $(0, 1, 0)$ and $(1, 0, 0)$.

**(b)** Take

$$M = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

Then $M\mathbf{x} = (0, x_2, x_3)$, so the null space is the set with $x_2 = x_3 = 0$, the $x$-axis, and the column space is spanned by $(0, 1, 0)$ and $(0, 0, 1)$, the $yz$-plane.
