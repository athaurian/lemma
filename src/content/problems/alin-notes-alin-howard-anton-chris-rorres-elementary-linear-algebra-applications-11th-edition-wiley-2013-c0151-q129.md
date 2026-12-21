---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.4 (The Geometry of Linear Systems)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es34"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q129.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 185 / book p. 171)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, find vector and parametric equations of the plane in $\mathbb{R}^3$ that passes through the origin and is orthogonal to $\mathbf{v}$.

15. $\mathbf{v} = (4, 0, -5)$  [Hint: Construct two nonparallel vectors orthogonal to $\mathbf{v}$ in $\mathbb{R}^3$.]

## Hint

The plane $\mathbf{v}\cdot\mathbf{x} = 0$ is the plane through the origin with normal $\mathbf{v}$; find two independent solutions.

## Solution

Take two vectors orthogonal to $(4, 0, -5)$: $(0, 1, 0)$ and $(5, 0, 4)$, since $4(0) + 0(1) - 5(0) = 0$ and $4(5) + 0 - 5(4) = 0$.

Vector equation: $(x, y, z) = t_1(0, 1, 0) + t_2(5, 0, 4)$.

Parametric equations: $x = 5t_2$, $y = t_1$, $z = 4t_2$.
