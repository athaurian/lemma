---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q175.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 194 / book p. 180)"
rubric_files: []
has_diagram: false
---

## Problem

30. Let $\mathbf{a} = (a_1, a_2, a_3)$, $\mathbf{b} = (b_1, b_2, b_3)$, $\mathbf{c} = (c_1, c_2, c_3)$, and $\mathbf{d} = (d_1, d_2, d_3)$. Show that

$$(\mathbf{a} + \mathbf{d})\cdot(\mathbf{b}\times\mathbf{c}) = \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) + \mathbf{d}\cdot(\mathbf{b}\times\mathbf{c}).$$

## Hint

Use the distributivity of the dot product, $(\mathbf{x} + \mathbf{y})\cdot\mathbf{z} = \mathbf{x}\cdot\mathbf{z} + \mathbf{y}\cdot\mathbf{z}$.

## Solution

By distributivity of the dot product,

$$(\mathbf{a} + \mathbf{d})\cdot(\mathbf{b}\times\mathbf{c}) = \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) + \mathbf{d}\cdot(\mathbf{b}\times\mathbf{c}).$$

In determinant language, the first row of the determinant is linear: expanding along it gives the same identity.
