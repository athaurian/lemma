---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 21"
    id: alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q55
has_diagram: false
---

## Problem

23. Show that two nonzero vectors $\mathbf{v}_1$ and $\mathbf{v}_2$ in $\mathbb{R}^3$ are orthogonal if and only if their direction cosines satisfy

$$\cos\alpha_1\cos\alpha_2 + \cos\beta_1\cos\beta_2 + \cos\gamma_1\cos\gamma_2 = 0$$

## Hint

Divide $\mathbf{v}_1\cdot\mathbf{v}_2$ by $\lVert\mathbf{v}_1\rVert\lVert\mathbf{v}_2\rVert$ and use the direction-cosine formulas.

## Solution

Since the vectors are nonzero, $\mathbf{v}_1\cdot\mathbf{v}_2 = 0$ if and only if

$$\frac{\mathbf{v}_1\cdot\mathbf{v}_2}{\lVert\mathbf{v}_1\rVert\,\lVert\mathbf{v}_2\rVert} = 0.$$

Expanding the dot product and grouping terms,

$$\frac{\mathbf{v}_1\cdot\mathbf{v}_2}{\lVert\mathbf{v}_1\rVert\,\lVert\mathbf{v}_2\rVert} = \sum_{i=1}^{3} \frac{v_{1i}}{\lVert\mathbf{v}_1\rVert}\cdot\frac{v_{2i}}{\lVert\mathbf{v}_2\rVert} = \cos\alpha_1\cos\alpha_2 + \cos\beta_1\cos\beta_2 + \cos\gamma_1\cos\gamma_2,$$

by Exercise 21. Hence the vectors are orthogonal exactly when this sum is zero.
