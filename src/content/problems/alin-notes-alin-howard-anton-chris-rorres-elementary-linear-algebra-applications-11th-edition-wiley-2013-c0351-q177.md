---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q177"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q177.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

Verify that the vectors
$$
\begin{aligned}
\mathbf{v}_{1} &= \left(-\frac{3}{5}, \frac{4}{5}, 0\right), \\
\mathbf{v}_{2} &= \left(\frac{4}{5}, \frac{3}{5}, 0\right), \\
\mathbf{v}_{3} &= (0, 0, 1)
\end{aligned}
$$
form an orthonormal basis for $R^{3}$ with respect to the Euclidean inner product, and then use Theorem 6.3.2(b) to express the vector $\mathbf{u} = (1, -2, 2)$ as a linear combination of $\mathbf{v}_{1}$, $\mathbf{v}_{2}$,
and $\mathbf{v}_{3}$.

## Hint

For an orthonormal basis, Theorem 6.3.2(b) expands $\mathbf{u}$ in the basis vectors with coefficients $\langle\mathbf{u}, \mathbf{v}_{i}\rangle$, so only inner products are needed.

## Solution

The pairwise inner products are
$$\mathbf{v}_{1} \cdot \mathbf{v}_{2} = -\frac{12}{25} + \frac{12}{25} + 0 = 0, \qquad \mathbf{v}_{1} \cdot \mathbf{v}_{3} = 0, \qquad \mathbf{v}_{2} \cdot \mathbf{v}_{3} = 0,$$
and each vector has norm $1$, since $\frac{9}{25} + \frac{16}{25} = 1$. Three orthonormal vectors in $R^{3}$ form an orthonormal basis.

By Theorem 6.3.2(b) the coefficients are the inner products with $\mathbf{u} = (1, -2, 2)$:
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = -\frac{3}{5} - \frac{8}{5} + 0 = -\frac{11}{5}, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = \frac{4}{5} - \frac{6}{5} + 0 = -\frac{2}{5}, \qquad \langle\mathbf{u}, \mathbf{v}_{3}\rangle = 2.$$
Therefore
$$\mathbf{u} = -\frac{11}{5}\mathbf{v}_{1} - \frac{2}{5}\mathbf{v}_{2} + 2\mathbf{v}_{3}.$$
As a check, $-\frac{11}{5}\left(-\frac{3}{5}, \frac{4}{5}, 0\right) - \frac{2}{5}\left(\frac{4}{5}, \frac{3}{5}, 0\right) + 2(0, 0, 1) = (1, -2, 2)$.
