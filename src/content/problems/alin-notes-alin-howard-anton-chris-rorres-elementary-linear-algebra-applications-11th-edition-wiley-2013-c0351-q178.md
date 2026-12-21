---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q178"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q178.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

Use Theorem 6.3.2(b) to express the vector $\mathbf{u} = (3, -7, 4)$ as a linear combination of the vectors $\mathbf{v}_{1}$, $\mathbf{v}_{2}$, and $\mathbf{v}_{3}$ in Exercise 7.

## Hint

The basis from Exercise 7, $\mathbf{v}_{1} = \left(-\frac{3}{5}, \frac{4}{5}, 0\right)$, $\mathbf{v}_{2} = \left(\frac{4}{5}, \frac{3}{5}, 0\right)$, $\mathbf{v}_{3} = (0, 0, 1)$, is orthonormal, so each coefficient is an inner product with $\mathbf{u}$.

## Solution

Since the basis is orthonormal, Theorem 6.3.2(b) gives
$$\mathbf{u} = \langle\mathbf{u}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{u}, \mathbf{v}_{2}\rangle\mathbf{v}_{2} + \langle\mathbf{u}, \mathbf{v}_{3}\rangle\mathbf{v}_{3}.$$
The coefficients are
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = -\frac{9}{5} - \frac{28}{5} + 0 = -\frac{37}{5}, \quad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = \frac{12}{5} - \frac{21}{5} + 0 = -\frac{9}{5}, \quad \langle\mathbf{u}, \mathbf{v}_{3}\rangle = 4.$$
Therefore
$$\mathbf{u} = -\frac{37}{5}\mathbf{v}_{1} - \frac{9}{5}\mathbf{v}_{2} + 4\mathbf{v}_{3}.$$
As a check, $-\frac{37}{5}\left(-\frac{3}{5}, \frac{4}{5}, 0\right) - \frac{9}{5}\left(\frac{4}{5}, \frac{3}{5}, 0\right) + 4(0, 0, 1) = (3, -7, 4)$.
