---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q209"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q209.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

Find vectors $\mathbf{x}$ and $\mathbf{y}$ in $R^{2}$ that are orthonormal with respect to the inner product $\langle\mathbf{u}, \mathbf{v}\rangle = 3u_{1}v_{1} + 2u_{2}v_{2}$ but are not orthonormal with respect to the Euclidean inner product.

## Hint

The coordinate axes are already orthogonal for a weighted inner product. Divide each axis vector by its norm with respect to the weighted formula, and check that the Euclidean norms are not $1$.

## Solution

Take
$$\mathbf{x} = \left(\frac{1}{\sqrt{3}}, 0\right), \qquad \mathbf{y} = \left(0, \frac{1}{\sqrt{2}}\right).$$
With respect to the given inner product,
$$\langle\mathbf{x}, \mathbf{x}\rangle = 3 \cdot \frac{1}{3} = 1, \qquad \langle\mathbf{y}, \mathbf{y}\rangle = 2 \cdot \frac{1}{2} = 1, \qquad \langle\mathbf{x}, \mathbf{y}\rangle = 0,$$
so the pair is orthonormal for that inner product. With respect to the Euclidean inner product, however, $\|\mathbf{x}\| = \frac{1}{\sqrt{3}}$ and $\|\mathbf{y}\| = \frac{1}{\sqrt{2}}$, so the pair is not orthonormal there. The answer is not unique.
