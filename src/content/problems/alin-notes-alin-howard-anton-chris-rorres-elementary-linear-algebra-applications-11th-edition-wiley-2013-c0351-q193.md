---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 23
question_label: "23"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q193.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 23-24, the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthogonal with respect to the Euclidean inner product on $R^{4}$. Find the orthogonal projection of $\mathbf{b} = (1, 2, 0, -2)$ on the subspace $W$ spanned by these vectors.

**23.** $\mathbf{v}_{1} = (1, 1, 1, 1)$, $\mathbf{v}_{2} = (1, 1, -1, -1)$

## Hint

Since $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthogonal, use $\operatorname{proj}_{W}\mathbf{b} = \frac{\mathbf{b} \cdot \mathbf{v}_{1}}{\|\mathbf{v}_{1}\|^{2}}\mathbf{v}_{1} + \frac{\mathbf{b} \cdot \mathbf{v}_{2}}{\|\mathbf{v}_{2}\|^{2}}\mathbf{v}_{2}$.

## Solution

Both vectors have squared norm $4$. The inner products with $\mathbf{b}$ are
$$\mathbf{b} \cdot \mathbf{v}_{1} = 1 + 2 + 0 - 2 = 1, \qquad \mathbf{b} \cdot \mathbf{v}_{2} = 1 + 2 + 0 + 2 = 5.$$
Therefore
$$\operatorname{proj}_{W}\mathbf{b} = \frac{1}{4}(1, 1, 1, 1) + \frac{5}{4}(1, 1, -1, -1) = \left(\frac{3}{2}, \frac{3}{2}, -1, -1\right).$$
