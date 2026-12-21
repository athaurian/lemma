---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, let $\mathbf{u} = (3, 2, -1)$, $\mathbf{v} = (0, 2, -3)$, and $\mathbf{w} = (2, 6, 7)$. Compute the indicated vectors.

1. (a) $\mathbf{v}\times\mathbf{w}$

(b) $\mathbf{w}\times\mathbf{v}$

(c) $(\mathbf{u} + \mathbf{v})\times\mathbf{w}$

(d) $\mathbf{v}\cdot(\mathbf{v}\times\mathbf{w})$

(e) $\mathbf{v}\times\mathbf{v}$

(f) $(\mathbf{u} - 3\mathbf{w})\times(\mathbf{u} - 3\mathbf{w})$

## Hint

Use the determinant formula for the cross product; remember $\mathbf{v}\cdot(\mathbf{v}\times\mathbf{w}) = 0$ and $\mathbf{x}\times\mathbf{x} = \mathbf{0}$.

## Solution

(a) $\mathbf{v}\times\mathbf{w} = (2\cdot7 - (-3)\cdot6,\ (-3)\cdot2 - 0\cdot7,\ 0\cdot6 - 2\cdot2) = (32, -6, -4)$.

(b) $\mathbf{w}\times\mathbf{v} = -(\mathbf{v}\times\mathbf{w}) = (-32, 6, 4)$.

(c) $\mathbf{u} + \mathbf{v} = (3, 4, -4)$, so $(\mathbf{u} + \mathbf{v})\times\mathbf{w} = (4\cdot7 - (-4)\cdot6,\ (-4)\cdot2 - 3\cdot7,\ 3\cdot6 - 4\cdot2) = (52, -29, 10)$.

(d) $\mathbf{v}\cdot(\mathbf{v}\times\mathbf{w}) = 0$, since $\mathbf{v}\times\mathbf{w}$ is orthogonal to $\mathbf{v}$.

(e) $\mathbf{v}\times\mathbf{v} = \mathbf{0}$.

(f) $(\mathbf{u} - 3\mathbf{w})\times(\mathbf{u} - 3\mathbf{w}) = \mathbf{0}$, since a vector crossed with itself is zero.
