---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q137"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q137.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

23. (a) Find a homogeneous linear system of two equations in three unknowns whose solution space consists of those vectors in $\mathbb{R}^3$ that are orthogonal to $\mathbf{a} = (1, 1, 1)$ and $\mathbf{b} = (-2, 3, 0)$.

(b) What kind of geometric object is the solution space?

(c) Find a general solution of the system obtained in part (a), and confirm that Theorem 3.4.3 holds.

## Hint

The equations are $\mathbf{a}\cdot\mathbf{x} = 0$ and $\mathbf{b}\cdot\mathbf{x} = 0$.

## Solution

(a)

$$\begin{aligned} x_1 + x_2 + x_3 &= 0 \\ -2x_1 + 3x_2 &= 0 \end{aligned}$$

(b) The solution space is the intersection of two planes through the origin in $\mathbb{R}^3$, which is a line through the origin (the two normals are not parallel).

(c) From $-2x_1 + 3x_2 = 0$, $x_2 = \tfrac{2}{3}x_1$; then $x_3 = -x_1 - x_2 = -\tfrac{5}{3}x_1$. With $x_1 = 3t$:

$$\mathbf{x} = t(3, 2, -5).$$

Theorem 3.4.3 holds: $(1, 1, 1)\cdot(3, 2, -5) = 0$ and $(-2, 3, 0)\cdot(3, 2, -5) = 0$.
