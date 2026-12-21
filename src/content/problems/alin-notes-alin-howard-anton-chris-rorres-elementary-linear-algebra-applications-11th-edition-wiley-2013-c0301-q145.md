---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q145.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3.

11. $\mathbf{u} = (i,\ 2i,\ 3)$, $\mathbf{v} = (4,\ -2i,\ 1 + i)$, $\mathbf{w} = (2 - i,\ 2i,\ 5 + 3i)$, $k = 2i$

## Hint

Use $\mathbf{u}\cdot\mathbf{v} = u_1\overline{v_1} + u_2\overline{v_2} + u_3\overline{v_3}$, and remember that the conjugate is antisymmetric, $\mathbf{u}\cdot\mathbf{v} = \overline{\mathbf{v}\cdot\mathbf{u}}$.

## Solution

With $\mathbf{u} = (i,\ 2i,\ 3)$, $\mathbf{v} = (4,\ -2i,\ 1 + i)$, and $\mathbf{w} = (2 - i,\ 2i,\ 5 + 3i)$:

$$\mathbf{u}\cdot\mathbf{v} = i(4) + 2i(2i) + 3(1 - i) = 4i + 4i^2 + 3 - 3i = -1 + i,$$

$$\mathbf{u}\cdot\mathbf{w} = i(2 + i) + 2i(-2i) + 3(5 - 3i) = (2i - 1) + 4 + 15 - 9i = 18 - 7i,$$

$$\mathbf{v}\cdot\mathbf{w} = 4(2 + i) + (-2i)(-2i) + (1 + i)(5 - 3i) = (8 + 4i) - 4 + (8 + 2i) = 12 + 6i.$$

Formula (5) reads $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^T\overline{\mathbf{v}} = \overline{\mathbf{v}}^T\mathbf{u}$. Here $\overline{\mathbf{v}} = (4,\ 2i,\ 1 - i)$, and both products equal

$$\mathbf{u}^T\overline{\mathbf{v}} = i(4) + 2i(2i) + 3(1 - i) = -1 + i = 4(i) + 2i(2i) + (1 - i)(3) = \overline{\mathbf{v}}^T\mathbf{u}.$$

Theorem 5.3.3:

(a) $\mathbf{v}\cdot\mathbf{u} = 4(-i) + (-2i)(-2i) + (1 + i)(3) = -4i + 4i^2 + 3 + 3i = -1 - i$, and $\overline{\mathbf{v}\cdot\mathbf{u}} = -1 + i = \mathbf{u}\cdot\mathbf{v}$.

(b) $\mathbf{v} + \mathbf{w} = (6 - i,\ 0,\ 6 + 4i)$, so $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = i(6 + i) + 2i(0) + 3(6 - 4i) = 6i - 1 + 18 - 12i = 17 - 6i$, which equals $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w} = (-1 + i) + (18 - 7i) = 17 - 6i$.

(c) $k\mathbf{u} = 2i(i,\ 2i,\ 3) = (-2,\ -4,\ 6i)$, so $(k\mathbf{u})\cdot\mathbf{v} = -2(4) + (-4)(2i) + 6i(1 - i) = -8 - 8i + 6i + 6 = -2 - 2i$, which equals $k(\mathbf{u}\cdot\mathbf{v}) = 2i(-1 + i) = -2i + 2i^2 = -2 - 2i$.
