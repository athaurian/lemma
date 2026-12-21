---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q191.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

2. Repeat Exercise 1 for the vectors $\mathbf{u} = 3\mathbf{i} - 5\mathbf{j} + \mathbf{k}$, $\mathbf{v} = -2\mathbf{i} + 2\mathbf{k}$, and $\mathbf{w} = -\mathbf{j} + 4\mathbf{k}$.

## Hint

Write the vectors as $\mathbf{u} = (3, -5, 1)$, $\mathbf{v} = (-2, 0, 2)$, $\mathbf{w} = (0, -1, 4)$ and repeat the computations.

## Solution

With $\mathbf{u} = (3, -5, 1)$, $\mathbf{v} = (-2, 0, 2)$, $\mathbf{w} = (0, -1, 4)$:

(a) $3\mathbf{v} - 2\mathbf{u} = (-6, 0, 6) - (6, -10, 2) = (-12, 10, 4)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (1, -6, 7)$, so the norm is $\sqrt{1 + 36 + 49} = \sqrt{86}$.

(c) $-3\mathbf{u} = (-9, 15, -3)$ and $\mathbf{v} + 5\mathbf{w} = (-2, -5, 22)$; their difference is $(-7, 20, -25)$, with length $\sqrt{49 + 400 + 625} = \sqrt{1074}$.

(d) $\mathbf{u}\cdot\mathbf{w} = 9$ and $\mathbf{w}\cdot\mathbf{w} = 17$, so $\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \tfrac{9}{17}(0, -1, 4) = \left(0, -\tfrac{9}{17}, \tfrac{36}{17}\right)$.

(e) $\mathbf{v}\times\mathbf{w} = (2, 8, 2)$, so $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = 6 - 40 + 2 = -32$.

(f) $-5\mathbf{v} + \mathbf{w} = (10, -1, -6)$ and $(\mathbf{u}\cdot\mathbf{v})\mathbf{w} = -4(0, -1, 4) = (0, 4, -16)$, so the cross product is $(40, 160, 40)$.
