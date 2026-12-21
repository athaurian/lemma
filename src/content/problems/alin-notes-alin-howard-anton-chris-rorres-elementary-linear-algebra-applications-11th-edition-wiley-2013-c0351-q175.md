---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q175"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q175.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 5-6, show that the column vectors of $A$ form an orthogonal basis for the column space of $A$ with respect to the Euclidean inner product, and then find an orthonormal basis for that column space.

**5.** $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 5 \\ -1 & 2 & 0 \end{bmatrix}$

## Hint

The columns are orthogonal when every pair has inner product zero. Normalize each nonzero column to get an orthonormal basis for the same space.

## Solution

The column vectors of $A$ are $\mathbf{c}_{1} = (1, 0, -1)$, $\mathbf{c}_{2} = (2, 0, 2)$, and $\mathbf{c}_{3} = (0, 5, 0)$. Their pairwise inner products are
$$\mathbf{c}_{1} \cdot \mathbf{c}_{2} = 2 + 0 - 2 = 0, \qquad \mathbf{c}_{1} \cdot \mathbf{c}_{3} = 0, \qquad \mathbf{c}_{2} \cdot \mathbf{c}_{3} = 0,$$
so the columns form an orthogonal set. All three are nonzero, so they are linearly independent and form an orthogonal basis for the column space, which here is all of $R^{3}$.

The norms are $\|\mathbf{c}_{1}\| = \sqrt{2}$, $\|\mathbf{c}_{2}\| = \sqrt{8} = 2\sqrt{2}$, and $\|\mathbf{c}_{3}\| = 5$. Dividing each column by its norm gives the orthonormal basis
$$\left(\frac{1}{\sqrt{2}}, 0, -\frac{1}{\sqrt{2}}\right), \qquad \left(\frac{1}{\sqrt{2}}, 0, \frac{1}{\sqrt{2}}\right), \qquad (0, 1, 0).$$
