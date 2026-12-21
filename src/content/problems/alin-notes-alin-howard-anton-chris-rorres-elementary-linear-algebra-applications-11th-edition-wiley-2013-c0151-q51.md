---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q51.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

In Exercises 17-18, verify that the Cauchy-Schwarz inequality holds.

17. (a) $\mathbf{u} = (-3, 1, 0)$, $\mathbf{v} = (2, -1, 3)$

(b) $\mathbf{u} = (0, 2, 2, 1)$, $\mathbf{v} = (1, 1, 1, 1)$

## Hint

Compute $|\mathbf{u}\cdot\mathbf{v}|$ and $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert$ and compare.

## Solution

(a) $|\mathbf{u}\cdot\mathbf{v}| = |-6 - 1 + 0| = 7$ and $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert = \sqrt{10}\,\sqrt{14} = \sqrt{140} \approx 11.83$, so $7 \le \sqrt{140}$.

(b) $|\mathbf{u}\cdot\mathbf{v}| = |0 + 2 + 2 + 1| = 5$ and $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert = 3 \cdot 2 = 6$, so $5 \le 6$.
