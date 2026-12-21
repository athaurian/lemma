---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q180"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q180.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

Verify that the vectors
$$
\begin{aligned}
\mathbf{v}_{1} &= (1, -1, 2, -1), \\
\mathbf{v}_{2} &= (-2, 2, 3, 2), \\
\mathbf{v}_{3} &= (1, 2, 0, -1), \\
\mathbf{v}_{4} &= (1, 0, 0, 1)
\end{aligned}
$$
form an orthogonal basis for $R^{4}$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(a) to express the vector $\mathbf{u} = (1, 1, 1, 1)$ as a linear combination of $\mathbf{v}_{1}$, $\mathbf{v}_{2}$, $\mathbf{v}_{3}$,
and $\mathbf{v}_{4}$.

## Hint

All six pairwise inner products must vanish. Then Theorem 6.3.2(a) gives each coefficient as $\langle\mathbf{u}, \mathbf{v}_{i}\rangle / \|\mathbf{v}_{i}\|^{2}$.

## Solution

All six pairwise inner products vanish:
$$\mathbf{v}_{1} \cdot \mathbf{v}_{2} = \mathbf{v}_{1} \cdot \mathbf{v}_{3} = \mathbf{v}_{1} \cdot \mathbf{v}_{4} = \mathbf{v}_{2} \cdot \mathbf{v}_{3} = \mathbf{v}_{2} \cdot \mathbf{v}_{4} = \mathbf{v}_{3} \cdot \mathbf{v}_{4} = 0.$$
For example, $\mathbf{v}_{1} \cdot \mathbf{v}_{2} = -2 - 2 + 6 - 2 = 0$ and $\mathbf{v}_{3} \cdot \mathbf{v}_{4} = 1 + 0 + 0 - 1 = 0$. The squared norms are
$$\|\mathbf{v}_{1}\|^{2} = 7, \qquad \|\mathbf{v}_{2}\|^{2} = 21, \qquad \|\mathbf{v}_{3}\|^{2} = 6, \qquad \|\mathbf{v}_{4}\|^{2} = 2.$$
Four nonzero orthogonal vectors in $R^{4}$ form an orthogonal basis. The inner products with $\mathbf{u} = (1, 1, 1, 1)$ are
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = 1, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = 5, \qquad \langle\mathbf{u}, \mathbf{v}_{3}\rangle = 2, \qquad \langle\mathbf{u}, \mathbf{v}_{4}\rangle = 2,$$
so Theorem 6.3.2(a) gives
$$\mathbf{u} = \frac{1}{7}\mathbf{v}_{1} + \frac{5}{21}\mathbf{v}_{2} + \frac{2}{6}\mathbf{v}_{3} + \frac{2}{2}\mathbf{v}_{4} = \frac{1}{7}\mathbf{v}_{1} + \frac{5}{21}\mathbf{v}_{2} + \frac{1}{3}\mathbf{v}_{3} + \mathbf{v}_{4}.$$
