---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.10 (Properties of Matrix Transformations)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0251"
question_number: 120
question_label: "4.10 Exercise 14"
points: null
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 292 / book p. 278)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 13–14, determine by inspection whether the stated matrix operator is one-to-one.

14. (a) A rotation about the $z$-axis in $\mathbb{R}^3$. (b) A reflection about the $xy$-plane in $\mathbb{R}^3$. (c) A dilation with factor $k > 0$ in $\mathbb{R}^3$. (d) An orthogonal projection onto the $xz$-plane in $\mathbb{R}^3$.

## Hint

Look at the kernel: does any nonzero vector get mapped to $\mathbf{0}$?

## Solution

**(a)** One-to-one. Every rotation about the $z$-axis is invertible, with inverse the rotation by the opposite angle.

**(b)** One-to-one. Reflection about the $xy$-plane, $(x, y, z) \mapsto (x, y, -z)$, is its own inverse.

**(c)** One-to-one. A dilation with $k > 0$ is multiplication by $kI_3$, which is invertible.

**(d)** Not one-to-one. The projection maps every vector $(0, y, 0)$ to $\mathbf{0}$, so its kernel contains the whole $y$-axis.
