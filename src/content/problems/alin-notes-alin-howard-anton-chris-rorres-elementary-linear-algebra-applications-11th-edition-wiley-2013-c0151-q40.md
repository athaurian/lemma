---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q40"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 6
question_label: "6"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q40.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, evaluate the given expression with $\mathbf{u} = (-2, -1, 4, 5)$, $\mathbf{v} = (3, 1, -5, 7)$, and $\mathbf{w} = (-6, 2, 1, 1)$.

6. (a) $\lVert\mathbf{u}\rVert + \lVert-2\mathbf{v}\rVert + \lVert-3\mathbf{w}\rVert$

(b) $\lVert\lVert\mathbf{u} - \mathbf{v}\rVert\mathbf{w}\rVert$

## Hint

Use $\lVert k\mathbf{v}\rVert = |k|\,\lVert\mathbf{v}\rVert$; in (b) the inner norm is just a scalar multiplying $\mathbf{w}$.

## Solution

(a) $\lVert\mathbf{u}\rVert + 2\lVert\mathbf{v}\rVert + 3\lVert\mathbf{w}\rVert = \sqrt{46} + 2\sqrt{84} + 3\sqrt{42}$.

(b) $\mathbf{u} - \mathbf{v} = (-5, -2, 9, -2)$, so $\lVert\mathbf{u} - \mathbf{v}\rVert = \sqrt{25 + 4 + 81 + 4} = \sqrt{114}$, and the expression equals $\sqrt{114}\,\lVert\mathbf{w}\rVert = \sqrt{114}\,\sqrt{42} = \sqrt{4788} = 6\sqrt{133}$.
