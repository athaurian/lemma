---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q190.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

1. Let $\mathbf{u} = (-2, 0, 4)$, $\mathbf{v} = (3, -1, 6)$, and $\mathbf{w} = (2, -5, -5)$. Compute

(a) $3\mathbf{v} - 2\mathbf{u}$

(b) $\lVert\mathbf{u} + \mathbf{v} + \mathbf{w}\rVert$

(c) the distance between $-3\mathbf{u}$ and $\mathbf{v} + 5\mathbf{w}$

(d) $\operatorname{proj}_{\mathbf{w}}\mathbf{u}$

(e) $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w})$

(f) $(-5\mathbf{v} + \mathbf{w})\times((\mathbf{u}\cdot\mathbf{v})\mathbf{w})$

## Hint

Work componentwise; for (c) use $\lVert(-3\mathbf{u}) - (\mathbf{v} + 5\mathbf{w})\rVert$ and for (e) the determinant of the three vectors.

## Solution

(a) $3(3, -1, 6) - 2(-2, 0, 4) = (9, -3, 18) - (-4, 0, 8) = (13, -3, 10)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (3, -6, 5)$, so $\lVert\mathbf{u} + \mathbf{v} + \mathbf{w}\rVert = \sqrt{9 + 36 + 25} = \sqrt{70}$.

(c) $-3\mathbf{u} = (6, 0, -12)$ and $\mathbf{v} + 5\mathbf{w} = (13, -26, -19)$. Their difference is $(-7, 26, 7)$, so the distance is $\sqrt{49 + 676 + 49} = \sqrt{774}$.

(d) $\mathbf{u}\cdot\mathbf{w} = -24$ and $\mathbf{w}\cdot\mathbf{w} = 54$, so $\operatorname{proj}_{\mathbf{w}}\mathbf{u} = \tfrac{-24}{54}(2, -5, -5) = \left(-\tfrac{8}{9}, \tfrac{20}{9}, \tfrac{20}{9}\right)$.

(e) $\mathbf{v}\times\mathbf{w} = (35, 27, -13)$, so $\mathbf{u}\cdot(\mathbf{v}\times\mathbf{w}) = -70 + 0 - 52 = -122$.

(f) $-5\mathbf{v} + \mathbf{w} = (-13, 0, -35)$, $\mathbf{u}\cdot\mathbf{v} = 18$, so $(\mathbf{u}\cdot\mathbf{v})\mathbf{w} = (36, -90, -90)$ and the cross product is $(-3150, -2430, 1170)$.
