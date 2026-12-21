---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q150"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q150.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: true
---

## Problem

40. As illustrated in the accompanying figure, the vectors $u = (1, \sqrt{3})$ and $v = (-1, \sqrt{3})$ have norm $2$ and an angle of $60^{\circ}$ between them relative to the Euclidean inner product. Find a weighted Euclidean inner product with respect to which $u$ and $v$ are orthogonal unit vectors.

![Circle of radius 2 with the vectors u and v at 60 degrees](/diagrams/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q150-fig1.svg)

## Hint

Write the weighted inner product as $\langle x, y\rangle = w_1x_1y_1 + w_2x_2y_2$ with $w_1, w_2 > 0$. Impose $\langle u, v\rangle = 0$ and $\langle u, u\rangle = \langle v, v\rangle = 1$.

## Solution

Let $\langle x, y\rangle = w_1x_1y_1 + w_2x_2y_2$ with $w_1, w_2 > 0$. Orthogonality of $u$ and $v$ requires
$$\langle u, v\rangle = w_1(1)(-1) + w_2(\sqrt{3})(\sqrt{3}) = -w_1 + 3w_2 = 0,$$
so $w_1 = 3w_2$. The unit conditions require
$$\langle u, u\rangle = w_1(1)^2 + w_2(\sqrt{3})^2 = w_1 + 3w_2 = 1,$$
and the same equation holds for $v$ since $\langle v, v\rangle = w_1 + 3w_2$. Substituting $w_1 = 3w_2$ gives $6w_2 = 1$, so
$$w_2 = \frac{1}{6}, \qquad w_1 = \frac{1}{2}.$$
The weighted Euclidean inner product is therefore
$$\langle x, y\rangle = \frac{1}{2}x_1y_1 + \frac{1}{6}x_2y_2.$$
