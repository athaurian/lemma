---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 38
question_label: "T2"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q72.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 169 / book p. 155)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Find, to the nearest degree, the angles that a diagonal of a box with dimensions $10\text{ cm} \times 11\text{ cm} \times 25\text{ cm}$ makes with the edges of the box.

## Hint

Use $\mathbf{d} = (10, 11, 25)$ and $\cos\theta = \dfrac{\mathbf{d}\cdot\mathbf{e}}{\lVert\mathbf{d}\rVert\,\lVert\mathbf{e}\rVert}$ for each edge $\mathbf{e}$.

## Solution

$\lVert\mathbf{d}\rVert = \sqrt{100 + 121 + 625} = \sqrt{846} \approx 29.09$, so

$$\theta_1 = \arccos\frac{10}{\sqrt{846}} \approx 70^\circ, \quad \theta_2 = \arccos\frac{11}{\sqrt{846}} \approx 68^\circ, \quad \theta_3 = \arccos\frac{25}{\sqrt{846}} \approx 31^\circ.$$
