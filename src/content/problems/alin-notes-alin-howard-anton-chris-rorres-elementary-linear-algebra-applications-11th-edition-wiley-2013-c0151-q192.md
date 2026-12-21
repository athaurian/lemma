---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 3 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-ch3sup"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q192.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

3. Repeat parts (a)-(d) of Exercise 1 for the vectors $\mathbf{u} = (-2, 6, 2, 1)$, $\mathbf{v} = (-3, 0, 8, 0)$, and $\mathbf{w} = (9, 1, -6, -6)$.

## Hint

The same operations work in $\mathbb{R}^4$, componentwise.

## Solution

(a) $3\mathbf{v} - 2\mathbf{u} = (-9, 0, 24, 0) - (-4, 12, 4, 2) = (-5, -12, 20, -2)$.

(b) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (4, 7, 4, -5)$, so the norm is $\sqrt{16 + 49 + 16 + 25} = \sqrt{106}$.

(c) $-3\mathbf{u} = (6, -18, -6, -3)$ and $\mathbf{v} + 5\mathbf{w} = (42, 5, -22, -30)$; their difference is $(-36, -23, 16, 27)$, with length $\sqrt{1296 + 529 + 256 + 729} = \sqrt{2810}$.

(d) $\mathbf{u}\cdot\mathbf{w} = -18 + 6 - 12 - 6 = -30$ and $\mathbf{w}\cdot\mathbf{w} = 81 + 1 + 36 + 36 = 154$, so $\operatorname{proj}_{\mathbf{w}}\mathbf{u} = -\tfrac{15}{77}(9, 1, -6, -6) = \left(-\tfrac{135}{77}, -\tfrac{15}{77}, \tfrac{90}{77}, \tfrac{90}{77}\right)$.
