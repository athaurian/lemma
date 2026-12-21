---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q59"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q59.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

25. Estimate, to the nearest degree, the angles that a diagonal of a box with dimensions $10\text{ cm} \times 15\text{ cm} \times 25\text{ cm}$ makes with the edges of the box.

## Hint

Take the diagonal $\mathbf{d} = (10, 15, 25)$; with an edge $\mathbf{e}$, $\cos\theta = \dfrac{\mathbf{d}\cdot\mathbf{e}}{\lVert\mathbf{d}\rVert\,\lVert\mathbf{e}\rVert}$.

## Solution

Take the box to have edges $10$, $15$, $25$ along the coordinate axes, so the diagonal is $\mathbf{d} = (10, 15, 25)$ with $\lVert\mathbf{d}\rVert = \sqrt{100 + 225 + 625} = \sqrt{950} \approx 30.82$.

With the three edges, $\cos\theta_1 = \tfrac{10}{\sqrt{950}}$, $\cos\theta_2 = \tfrac{15}{\sqrt{950}}$, $\cos\theta_3 = \tfrac{25}{\sqrt{950}}$, giving

$$\theta_1 \approx 71^\circ, \quad \theta_2 \approx 61^\circ, \quad \theta_3 \approx 36^\circ.$$
