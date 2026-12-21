---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

34. Prove parts (a) and (c) of Theorem 3.2.3.

## Hint

Expand each dot product in components; for (c) use distributivity in each coordinate.

## Solution

Let $\mathbf{u} = (u_1, \dots, u_n)$, $\mathbf{v} = (v_1, \dots, v_n)$, $\mathbf{w} = (w_1, \dots, w_n)$.

(a) $\mathbf{0}\cdot\mathbf{v} = 0v_1 + \cdots + 0v_n = 0$, and $\mathbf{v}\cdot\mathbf{0} = \mathbf{0}\cdot\mathbf{v} = 0$ by symmetry.

(c) $\mathbf{u}\cdot(\mathbf{v} - \mathbf{w}) = \sum_i u_i(v_i - w_i) = \sum_i (u_i v_i - u_i w_i) = \sum_i u_i v_i - \sum_i u_i w_i = \mathbf{u}\cdot\mathbf{v} - \mathbf{u}\cdot\mathbf{w}$.
