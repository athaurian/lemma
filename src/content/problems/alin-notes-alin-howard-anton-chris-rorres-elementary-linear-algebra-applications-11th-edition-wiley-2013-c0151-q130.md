---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q130"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q130.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find vector and parametric equations of the plane in $\mathbb{R}^3$ that passes through the origin and is orthogonal to $\mathbf{v}$.

16. $\mathbf{v} = (3, 1, -6)$

## Hint

Solve $3x + y - 6z = 0$ and use two free variables as parameters.

## Solution

Take two vectors orthogonal to $(3, 1, -6)$: $(1, -3, 0)$ and $(0, 6, 1)$.

Vector equation: $(x, y, z) = t_1(1, -3, 0) + t_2(0, 6, 1)$.

Parametric equations: $x = t_1$, $y = -3t_1 + 6t_2$, $z = t_2$.
