---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q52"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q52.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 167 / book p. 153)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

In Exercises 17-18, verify that the Cauchy-Schwarz inequality holds.

18. (a) $\mathbf{u} = (4, 1, 1)$, $\mathbf{v} = (1, 2, 3)$

(b) $\mathbf{u} = (1, 2, 1, 2, 3)$, $\mathbf{v} = (0, 1, 1, 5, -2)$

## Hint

Compare $|\mathbf{u}\cdot\mathbf{v}|$ with $\sqrt{(\mathbf{u}\cdot\mathbf{u})(\mathbf{v}\cdot\mathbf{v})}$.

## Solution

(a) $|\mathbf{u}\cdot\mathbf{v}| = |4 + 2 + 3| = 9$ and $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert = \sqrt{18}\,\sqrt{14} = \sqrt{252} \approx 15.87$, so $9 \le \sqrt{252}$.

(b) $|\mathbf{u}\cdot\mathbf{v}| = |0 + 2 + 1 + 10 - 6| = 7$ and $\lVert\mathbf{u}\rVert\,\lVert\mathbf{v}\rVert = \sqrt{19}\,\sqrt{31} = \sqrt{589} \approx 24.27$, so $7 \le \sqrt{589}$.
