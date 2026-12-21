---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q200"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 30
question_label: "30"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q200.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29-30, let $R^{3}$ have the Euclidean inner product and use the Gram-Schmidt process to transform the basis $\{\mathbf{u}_{1}, \mathbf{u}_{2}, \mathbf{u}_{3}\}$ into an orthonormal basis.

**30.** $\mathbf{u}_{1} = (1, 0, 0)$, $\mathbf{u}_{2} = (3, 7, -2)$, $\mathbf{u}_{3} = (0, 4, 1)$

## Hint

Apply $\mathbf{v}_{k} = \mathbf{u}_{k} - \sum_{j<k} \frac{\mathbf{u}_{k} \cdot \mathbf{v}_{j}}{\mathbf{v}_{j} \cdot \mathbf{v}_{j}}\mathbf{v}_{j}$ and normalize each $\mathbf{v}_{k}$.

## Solution

Step 1. $\mathbf{v}_{1} = (1, 0, 0)$, with $\|\mathbf{v}_{1}\|^{2} = 1$.

Step 2. $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = 3$, so $\mathbf{v}_{2} = (3, 7, -2) - 3(1, 0, 0) = (0, 7, -2)$, with $\|\mathbf{v}_{2}\|^{2} = 53$.

Step 3. Here $\mathbf{u}_{3} \cdot \mathbf{v}_{1} = 0$ and $\mathbf{u}_{3} \cdot \mathbf{v}_{2} = 28 - 2 = 26$, so
$$\mathbf{v}_{3} = (0, 4, 1) - \frac{26}{53}(0, 7, -2) = \left(0, \frac{30}{53}, \frac{105}{53}\right),$$
with $\|\mathbf{v}_{3}\|^{2} = \frac{900 + 11025}{2809} = \frac{11925}{2809} = \frac{225}{53}$.

Normalizing gives the orthonormal basis
$$\mathbf{q}_{1} = (1, 0, 0), \qquad \mathbf{q}_{2} = \left(0, \frac{7}{\sqrt{53}}, -\frac{2}{\sqrt{53}}\right), \qquad \mathbf{q}_{3} = \left(0, \frac{2}{\sqrt{53}}, \frac{7}{\sqrt{53}}\right).$$
