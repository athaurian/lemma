---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q194"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q194.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthogonal with respect to the Euclidean inner product on $R^{4}$. Find the orthogonal projection of $\mathbf{b} = (1, 2, 0, -2)$ on the subspace $W$ spanned by these vectors.

**24.** $\mathbf{v}_{1} = (0, 1, -4, -1)$, $\mathbf{v}_{2} = (3, 5, 1, 1)$

## Hint

Since $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthogonal, use $\operatorname{proj}_{W}\mathbf{b} = \frac{\mathbf{b} \cdot \mathbf{v}_{1}}{\|\mathbf{v}_{1}\|^{2}}\mathbf{v}_{1} + \frac{\mathbf{b} \cdot \mathbf{v}_{2}}{\|\mathbf{v}_{2}\|^{2}}\mathbf{v}_{2}$.

## Solution

The squared norms are $\|\mathbf{v}_{1}\|^{2} = 0 + 1 + 16 + 1 = 18$ and $\|\mathbf{v}_{2}\|^{2} = 9 + 25 + 1 + 1 = 36$. The inner products with $\mathbf{b}$ are
$$\mathbf{b} \cdot \mathbf{v}_{1} = 0 + 2 + 0 + 2 = 4, \qquad \mathbf{b} \cdot \mathbf{v}_{2} = 3 + 10 + 0 - 2 = 11.$$
Therefore
$$\operatorname{proj}_{W}\mathbf{b} = \frac{2}{9}(0, 1, -4, -1) + \frac{11}{36}(3, 5, 1, 1) = \left(\frac{11}{12}, \frac{7}{4}, -\frac{7}{12}, \frac{1}{12}\right).$$
