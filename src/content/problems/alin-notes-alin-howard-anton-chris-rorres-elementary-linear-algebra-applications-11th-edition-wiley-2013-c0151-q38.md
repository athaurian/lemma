---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 3-4, evaluate the given expression with $\mathbf{u} = (2, -2, 3)$, $\mathbf{v} = (1, -3, 4)$, and $\mathbf{w} = (3, 6, -4)$.

4. (a) $\lVert\mathbf{u} + \mathbf{v} + \mathbf{w}\rVert$

(b) $\lVert\mathbf{u} - \mathbf{v}\rVert$

(c) $\lVert3\mathbf{v}\rVert - 3\lVert\mathbf{v}\rVert$

(d) $\lVert\mathbf{u}\rVert - \lVert\mathbf{v}\rVert$

## Hint

In part (c) use $\lVert k\mathbf{v}\rVert = |k|\,\lVert\mathbf{v}\rVert$.

## Solution

(a) $\mathbf{u} + \mathbf{v} + \mathbf{w} = (6, 1, 3)$, so the norm is $\sqrt{36 + 1 + 9} = \sqrt{46}$.

(b) $\mathbf{u} - \mathbf{v} = (1, 1, -1)$, so the norm is $\sqrt{3}$.

(c) $\lVert3\mathbf{v}\rVert = 3\lVert\mathbf{v}\rVert$ by Theorem 3.2.1(c), so the expression equals $0$.

(d) $\lVert\mathbf{u}\rVert - \lVert\mathbf{v}\rVert = \sqrt{17} - \sqrt{26}$.
