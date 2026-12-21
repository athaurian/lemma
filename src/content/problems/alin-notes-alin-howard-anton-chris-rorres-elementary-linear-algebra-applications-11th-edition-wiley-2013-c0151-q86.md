---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q86"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q86.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 176 / book p. 162)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 13-14, find $\lVert\operatorname{proj}_{\mathbf{a}}\mathbf{u}\rVert$.

14. (a) $\mathbf{u} = (5, 6)$, $\mathbf{a} = (2, -1)$

(b) $\mathbf{u} = (3, -2, 6)$, $\mathbf{a} = (1, 2, -7)$

## Hint

The norm of the projection is $|\mathbf{u}\cdot\mathbf{a}|/\lVert\mathbf{a}\rVert$.

## Solution

(a) $\mathbf{u}\cdot\mathbf{a} = 10 - 6 = 4$ and $\lVert\mathbf{a}\rVert = \sqrt{5}$, so $\lVert\operatorname{proj}_{\mathbf{a}}\mathbf{u}\rVert = \tfrac{4}{\sqrt{5}}$.

(b) $\mathbf{u}\cdot\mathbf{a} = 3 - 4 - 42 = -43$ and $\lVert\mathbf{a}\rVert = \sqrt{1 + 4 + 49} = \sqrt{54}$, so $\lVert\operatorname{proj}_{\mathbf{a}}\mathbf{u}\rVert = \tfrac{43}{\sqrt{54}}$.
