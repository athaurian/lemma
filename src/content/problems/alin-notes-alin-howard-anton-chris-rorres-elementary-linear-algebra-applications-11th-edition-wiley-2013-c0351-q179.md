---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q179"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q179.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

Verify that the vectors
$$
\begin{aligned}
\mathbf{v}_{1} &= (2, -2, 1), \\
\mathbf{v}_{2} &= (2, 1, -2), \\
\mathbf{v}_{3} &= (1, 2, 2)
\end{aligned}
$$
form an orthogonal basis for $R^{3}$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(a) to express the vector $\mathbf{u} = (-1, 0, 2)$ as a linear combination of $\mathbf{v}_{1}$, $\mathbf{v}_{2}$,
and $\mathbf{v}_{3}$.

## Hint

For an orthogonal basis, Theorem 6.3.2(a) gives $\mathbf{u} = \sum_{i} \frac{\langle\mathbf{u}, \mathbf{v}_{i}\rangle}{\|\mathbf{v}_{i}\|^{2}}\mathbf{v}_{i}$. Here each $\mathbf{v}_{i}$ has norm $3$.

## Solution

The pairwise inner products are
$$\mathbf{v}_{1} \cdot \mathbf{v}_{2} = 4 - 2 - 2 = 0, \qquad \mathbf{v}_{1} \cdot \mathbf{v}_{3} = 2 - 4 + 2 = 0, \qquad \mathbf{v}_{2} \cdot \mathbf{v}_{3} = 2 + 2 - 4 = 0,$$
so the set is orthogonal. Each vector has norm $\sqrt{4 + 4 + 1} = 3$, so the three nonzero orthogonal vectors form an orthogonal basis for $R^{3}$.

The coefficients in Theorem 6.3.2(a) are $\frac{\langle\mathbf{u}, \mathbf{v}_{i}\rangle}{\|\mathbf{v}_{i}\|^{2}} = \frac{\langle\mathbf{u}, \mathbf{v}_{i}\rangle}{9}$, with
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = -2 + 0 + 2 = 0, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = -2 + 0 - 4 = -6, \qquad \langle\mathbf{u}, \mathbf{v}_{3}\rangle = -1 + 0 + 4 = 3.$$
Therefore
$$\mathbf{u} = 0\mathbf{v}_{1} - \frac{6}{9}\mathbf{v}_{2} + \frac{3}{9}\mathbf{v}_{3} = -\frac{2}{3}\mathbf{v}_{2} + \frac{1}{3}\mathbf{v}_{3}.$$
As a check, $-\frac{2}{3}(2, 1, -2) + \frac{1}{3}(1, 2, 2) = (-1, 0, 2)$.
