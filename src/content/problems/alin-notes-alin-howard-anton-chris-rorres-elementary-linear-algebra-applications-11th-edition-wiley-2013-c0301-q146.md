---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.3, Exercise Set 5.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es53"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q146.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 338 / book p. 324)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 11–12, compute $\mathbf{u}\cdot\mathbf{v}$, $\mathbf{u}\cdot\mathbf{w}$, and $\mathbf{v}\cdot\mathbf{w}$, and show that the vectors satisfy Formula (5) and parts (a), (b), and (c) of Theorem 5.3.3.

12. $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$, $k = 1 + i$

## Hint

Use $\mathbf{u}\cdot\mathbf{v} = u_1\overline{v_1} + u_2\overline{v_2} + u_3\overline{v_3}$, and remember that the conjugate is antisymmetric, $\mathbf{u}\cdot\mathbf{v} = \overline{\mathbf{v}\cdot\mathbf{u}}$.

## Solution

With $\mathbf{u} = (1 + i,\ 4,\ 3i)$, $\mathbf{v} = (3,\ -4i,\ 2 + 3i)$, and $\mathbf{w} = (1 - i,\ 4i,\ 4 - 5i)$:

$$\mathbf{u}\cdot\mathbf{v} = (1 + i)(3) + 4(4i) + 3i(2 - 3i) = 3 + 3i + 16i + 6i + 9 = 12 + 25i,$$

$$\mathbf{u}\cdot\mathbf{w} = (1 + i)(1 + i) + 4(-4i) + 3i(4 + 5i) = 2i - 16i + 12i - 15 = -15 - 2i,$$

$$\mathbf{v}\cdot\mathbf{w} = 3(1 + i) + (-4i)(-4i) + (2 + 3i)(4 + 5i) = (3 + 3i) - 16 + (-7 + 22i) = -20 + 25i.$$

Formula (5) reads $\mathbf{u}\cdot\mathbf{v} = \mathbf{u}^T\overline{\mathbf{v}} = \overline{\mathbf{v}}^T\mathbf{u}$. Here $\overline{\mathbf{v}} = (3,\ 4i,\ 2 - 3i)$, and both products equal

$$\mathbf{u}^T\overline{\mathbf{v}} = (1 + i)(3) + 4(4i) + 3i(2 - 3i) = 12 + 25i = 3(1 + i) + 4i(4) + (2 - 3i)(3i) = \overline{\mathbf{v}}^T\mathbf{u}.$$

Theorem 5.3.3:

(a) $\mathbf{v}\cdot\mathbf{u} = 3(1 - i) + (-4i)(4) + (2 + 3i)(-3i) = 3 - 3i - 16i - 6i + 9 = 12 - 25i = \overline{\mathbf{u}\cdot\mathbf{v}}$.

(b) $\mathbf{v} + \mathbf{w} = (4 - i,\ 0,\ 6 - 2i)$, so $\mathbf{u}\cdot(\mathbf{v} + \mathbf{w}) = (1 + i)(4 + i) + 0 + 3i(6 + 2i) = (3 + 5i) + 18i - 6 = -3 + 23i$, which equals $\mathbf{u}\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{w} = (12 + 25i) + (-15 - 2i) = -3 + 23i$.

(c) $k\mathbf{u} = (1 + i)(1 + i,\ 4,\ 3i) = (2i,\ 4 + 4i,\ -3 + 3i)$, so $(k\mathbf{u})\cdot\mathbf{v} = 2i(3) + (4 + 4i)(4i) + (-3 + 3i)(2 - 3i) = 6i + (-16 + 16i) + (3 + 15i) = -13 + 37i$, which equals $k(\mathbf{u}\cdot\mathbf{v}) = (1 + i)(12 + 25i) = -13 + 37i$.
