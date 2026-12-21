---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q45"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q45.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the Euclidean distance between $\mathbf{u}$ and $\mathbf{v}$ and the cosine of the angle between those vectors. State whether that angle is acute, obtuse, or $90^\circ$.

11. (a) $\mathbf{u} = (3, 3, 3)$, $\mathbf{v} = (1, 0, 4)$

(b) $\mathbf{u} = (0, -2, -1, 1)$, $\mathbf{v} = (-3, 2, 4, 4)$

## Hint

Distance is $\lVert\mathbf{u} - \mathbf{v}\rVert$ and $\cos\theta = \dfrac{\mathbf{u}\cdot\mathbf{v}}{\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert}$; the sign of the dot product decides acute, obtuse, or right.

## Solution

(a) $\mathbf{u} - \mathbf{v} = (2, 3, -1)$, so $d = \sqrt{4 + 9 + 1} = \sqrt{14}$. Also $\mathbf{u}\cdot\mathbf{v} = 3 + 0 + 12 = 15$, $\lVert\mathbf{u}\rVert = 3\sqrt{3}$, $\lVert\mathbf{v}\rVert = \sqrt{17}$, so $\cos\theta = \dfrac{15}{3\sqrt{51}} = \dfrac{5}{\sqrt{51}} > 0$: the angle is acute.

(b) $\mathbf{u} - \mathbf{v} = (3, -4, -5, -3)$, so $d = \sqrt{9 + 16 + 25 + 9} = \sqrt{59}$. Also $\mathbf{u}\cdot\mathbf{v} = 0 - 4 - 4 + 4 = -4$, $\lVert\mathbf{u}\rVert = \sqrt{6}$, $\lVert\mathbf{v}\rVert = \sqrt{45}$, so $\cos\theta = \dfrac{-4}{\sqrt{270}} < 0$: the angle is obtuse.
