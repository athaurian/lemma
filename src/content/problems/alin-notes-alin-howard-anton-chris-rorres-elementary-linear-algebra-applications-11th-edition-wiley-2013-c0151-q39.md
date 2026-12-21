---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q39"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q39.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, evaluate the given expression with $\mathbf{u} = (-2, -1, 4, 5)$, $\mathbf{v} = (3, 1, -5, 7)$, and $\mathbf{w} = (-6, 2, 1, 1)$.

5. (a) $\lVert3\mathbf{u} - 5\mathbf{v} + \mathbf{w}\rVert$

(b) $\lVert3\mathbf{u}\rVert - 5\lVert\mathbf{v}\rVert + \lVert\mathbf{w}\rVert$

(c) $\lVert-\lVert\mathbf{u}\rVert\mathbf{v}\rVert$

## Hint

For (c) pull the scalar out of the norm: $\lVert-\lVert\mathbf{u}\rVert\mathbf{v}\rVert = \lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert$.

## Solution

First $\lVert\mathbf{u}\rVert = \sqrt{4 + 1 + 16 + 25} = \sqrt{46}$, $\lVert\mathbf{v}\rVert = \sqrt{9 + 1 + 25 + 49} = \sqrt{84}$, and $\lVert\mathbf{w}\rVert = \sqrt{36 + 4 + 1 + 1} = \sqrt{42}$.

(a) $3\mathbf{u} - 5\mathbf{v} + \mathbf{w} = (-6, -3, 12, 15) - (15, 5, -25, 35) + (-6, 2, 1, 1) = (-27, -6, 38, -19)$, so the norm is $\sqrt{729 + 36 + 1444 + 361} = \sqrt{2570}$.

(b) $3\sqrt{46} - 5\sqrt{84} + \sqrt{42}$.

(c) $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert = \sqrt{46}\,\sqrt{84} = \sqrt{3864} = 2\sqrt{966}$.
