---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q199.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 29-30, let $R^{3}$ have the Euclidean inner product and use the Gram-Schmidt process to transform the basis $\{\mathbf{u}_{1}, \mathbf{u}_{2}, \mathbf{u}_{3}\}$ into an orthonormal basis.

**29.** $\mathbf{u}_{1} = (1, 1, 1)$, $\mathbf{u}_{2} = (-1, 1, 0)$, $\mathbf{u}_{3} = (1, 2, 1)$

## Hint

Apply $\mathbf{v}_{k} = \mathbf{u}_{k} - \sum_{j<k} \frac{\mathbf{u}_{k} \cdot \mathbf{v}_{j}}{\mathbf{v}_{j} \cdot \mathbf{v}_{j}}\mathbf{v}_{j}$ and normalize each $\mathbf{v}_{k}$.

## Solution

Step 1. $\mathbf{v}_{1} = (1, 1, 1)$, with $\|\mathbf{v}_{1}\|^{2} = 3$.

Step 2. $\mathbf{u}_{2} \cdot \mathbf{v}_{1} = 0$, so $\mathbf{v}_{2} = (-1, 1, 0)$, with $\|\mathbf{v}_{2}\|^{2} = 2$.

Step 3. Here $\mathbf{u}_{3} \cdot \mathbf{v}_{1} = 4$ and $\mathbf{u}_{3} \cdot \mathbf{v}_{2} = -1 + 2 = 1$, so
$$\mathbf{v}_{3} = (1, 2, 1) - \frac{4}{3}(1, 1, 1) - \frac{1}{2}(-1, 1, 0) = \left(\frac{1}{6}, \frac{1}{6}, -\frac{1}{3}\right),$$
with $\|\mathbf{v}_{3}\|^{2} = \frac{1}{36} + \frac{1}{36} + \frac{1}{9} = \frac{1}{6}$.

Normalizing gives the orthonormal basis
$$\mathbf{q}_{1} = \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right), \qquad \mathbf{q}_{2} = \left(-\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}, 0\right), \qquad \mathbf{q}_{3} = \left(\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, -\frac{2}{\sqrt{6}}\right).$$
