---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q138"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q138.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

24. (a) Find a homogeneous linear system of two equations in three unknowns whose solution space consists of those vectors in $\mathbb{R}^3$ that are orthogonal to $\mathbf{a} = (-3, 2, -1)$ and $\mathbf{b} = (0, -2, -2)$.

(b) What kind of geometric object is the solution space?

(c) Find a general solution of the system obtained in part (a), and confirm that Theorem 3.4.3 holds.

## Hint

Write the orthogonality conditions as two linear equations.

## Solution

(a)

$$\begin{aligned} -3x_1 + 2x_2 - x_3 &= 0 \\ -2x_2 - 2x_3 &= 0 \end{aligned}$$

(b) The intersection of two nonparallel planes through the origin: a line through the origin.

(c) The second equation gives $x_2 = -x_3$; the first then gives $x_1 = -x_3$. With $x_3 = t$:

$$\mathbf{x} = t(-1, -1, 1).$$

Theorem 3.4.3 holds: $(-3, 2, -1)\cdot(-1, -1, 1) = 3 - 2 - 1 = 0$ and $(0, -2, -2)\cdot(-1, -1, 1) = 2 - 2 = 0$.
