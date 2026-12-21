---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q37.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, evaluate the given expression with $\mathbf{u} = (2, -2, 3)$, $\mathbf{v} = (1, -3, 4)$, and $\mathbf{w} = (3, 6, -4)$.

3. (a) $\lVert\mathbf{u} + \mathbf{v}\rVert$

(b) $\lVert\mathbf{u}\rVert + \lVert\mathbf{v}\rVert$

(c) $\lVert-2\mathbf{u} + 2\mathbf{v}\rVert$

(d) $\lVert3\mathbf{u} - 5\mathbf{v} + \mathbf{w}\rVert$

## Hint

Compute the vector inside the norm first, then take the square root of the sum of the squares of its components.

## Solution

(a) $\mathbf{u} + \mathbf{v} = (3, -5, 7)$, so $\lVert\mathbf{u} + \mathbf{v}\rVert = \sqrt{9 + 25 + 49} = \sqrt{83}$.

(b) $\lVert\mathbf{u}\rVert = \sqrt{4 + 4 + 9} = \sqrt{17}$ and $\lVert\mathbf{v}\rVert = \sqrt{1 + 9 + 16} = \sqrt{26}$, so the sum is $\sqrt{17} + \sqrt{26}$.

(c) $-2\mathbf{u} + 2\mathbf{v} = (-4, 4, -6) + (2, -6, 8) = (-2, -2, 2)$, so the norm is $\sqrt{4 + 4 + 4} = 2\sqrt{3}$.

(d) $3\mathbf{u} - 5\mathbf{v} + \mathbf{w} = (6, -6, 9) - (5, -15, 20) + (3, 6, -4) = (4, 15, -15)$, so the norm is $\sqrt{16 + 225 + 225} = \sqrt{466}$.
