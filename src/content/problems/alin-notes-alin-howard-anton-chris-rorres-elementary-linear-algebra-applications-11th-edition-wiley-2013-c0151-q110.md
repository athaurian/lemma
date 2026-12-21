---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q110"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es33"
question_number: 38
question_label: "38"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q110.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 177 / book p. 163)"
rubric_files: []
has_diagram: false
---

## Problem

38. Let $\mathbf{u}$ and $\mathbf{v}$ be nonzero vectors in 2- or 3-space, and let $k = \lVert\mathbf{u}\rVert$ and $l = \lVert\mathbf{v}\rVert$. Prove that the vector $\mathbf{w} = l\mathbf{u} + k\mathbf{v}$ bisects the angle between $\mathbf{u}$ and $\mathbf{v}$.

## Hint

The sum of two unit vectors bisects the angle between them; write $\mathbf{w}$ as a positive multiple of that sum.

## Solution

Since $k = \lVert\mathbf{u}\rVert$ and $l = \lVert\mathbf{v}\rVert$,

$$\mathbf{w} = l\mathbf{u} + k\mathbf{v} = kl\left(\frac{\mathbf{u}}{k} + \frac{\mathbf{v}}{l}\right) = \lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert\left(\frac{\mathbf{u}}{\lVert\mathbf{u}\rVert} + \frac{\mathbf{v}}{\lVert\mathbf{v}\rVert}\right).$$

The vectors $\mathbf{u}/\lVert\mathbf{u}\rVert$ and $\mathbf{v}/\lVert\mathbf{v}\rVert$ are unit vectors, so their sum is the diagonal of a rhombus and bisects the angle between them. Multiplying by the positive scalar $\lVert\mathbf{u}\rVert\lVert\mathbf{v}\rVert$ does not change the direction, so $\mathbf{w}$ also bisects the angle.
