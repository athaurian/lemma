---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11-12, find the Euclidean distance between $\mathbf{u}$ and $\mathbf{v}$ and the cosine of the angle between those vectors. State whether that angle is acute, obtuse, or $90^\circ$.

12. (a) $\mathbf{u} = (1, 2, -3, 0)$, $\mathbf{v} = (5, 1, 2, -2)$

(b) $\mathbf{u} = (0, 1, 1, 1, 2)$, $\mathbf{v} = (2, 1, 0, 1, -3)$

## Hint

Compute $\mathbf{u} - \mathbf{v}$ for the distance and $\mathbf{u}\cdot\mathbf{v}/(\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert)$ for the cosine.

## Solution

(a) $\mathbf{u} - \mathbf{v} = (-4, 1, -5, 2)$, so $d = \sqrt{16 + 1 + 25 + 4} = \sqrt{46}$. Also $\mathbf{u}\cdot\mathbf{v} = 5 + 2 - 6 + 0 = 1$, $\lVert\mathbf{u}\rVert = \sqrt{14}$, $\lVert\mathbf{v}\rVert = \sqrt{34}$, so $\cos\theta = \dfrac{1}{\sqrt{476}} > 0$: the angle is acute.

(b) $\mathbf{u} - \mathbf{v} = (-2, 0, 1, 0, 5)$, so $d = \sqrt{4 + 0 + 1 + 0 + 25} = \sqrt{30}$. Also $\mathbf{u}\cdot\mathbf{v} = 0 + 1 + 0 + 1 - 6 = -4$, $\lVert\mathbf{u}\rVert = \sqrt{7}$, $\lVert\mathbf{v}\rVert = \sqrt{15}$, so $\cos\theta = \dfrac{-4}{\sqrt{105}} < 0$: the angle is obtuse.
