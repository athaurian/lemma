---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q147"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q147.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 193 / book p. 179)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, let $\mathbf{u} = (3, 2, -1)$, $\mathbf{v} = (0, 2, -3)$, and $\mathbf{w} = (2, 6, 7)$. Compute the indicated vectors.

2. (a) $\mathbf{u}\times\mathbf{v}$

(b) $-(\mathbf{u}\times\mathbf{v})$

(c) $\mathbf{u}\times(\mathbf{v} + \mathbf{w})$

(d) $\mathbf{w}\cdot(\mathbf{w}\times\mathbf{v})$

(e) $\mathbf{w}\times\mathbf{w}$

(f) $(7\mathbf{v} - 3\mathbf{u})\times(7\mathbf{v} - 3\mathbf{u})$

## Hint

Compute the cross products with the determinant formula and use the properties in Theorem 3.5.2.

## Solution

(a) $\mathbf{u}\times\mathbf{v} = (2\cdot(-3) - (-1)\cdot2,\ (-1)\cdot0 - 3\cdot(-3),\ 3\cdot2 - 2\cdot0) = (-4, 9, 6)$.

(b) $-(\mathbf{u}\times\mathbf{v}) = (4, -9, -6)$.

(c) $\mathbf{v} + \mathbf{w} = (2, 8, 4)$, so $\mathbf{u}\times(\mathbf{v} + \mathbf{w}) = (2\cdot4 - (-1)\cdot8,\ (-1)\cdot2 - 3\cdot4,\ 3\cdot8 - 2\cdot2) = (16, -14, 20)$. (Equivalently $\mathbf{u}\times\mathbf{v} + \mathbf{u}\times\mathbf{w} = (-4, 9, 6) + (20, -23, 14) = (16, -14, 20)$.)

(d) $\mathbf{w}\cdot(\mathbf{w}\times\mathbf{v}) = 0$.

(e) $\mathbf{w}\times\mathbf{w} = \mathbf{0}$.

(f) $(7\mathbf{v} - 3\mathbf{u})\times(7\mathbf{v} - 3\mathbf{u}) = \mathbf{0}$.
