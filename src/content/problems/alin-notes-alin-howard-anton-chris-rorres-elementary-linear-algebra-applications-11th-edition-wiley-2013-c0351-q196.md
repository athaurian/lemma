---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q196"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q196.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, the vectors $\mathbf{v}_{1}$, $\mathbf{v}_{2}$, and $\mathbf{v}_{3}$ are orthonormal with respect to the Euclidean inner product on $R^{4}$. Find the orthogonal projection of $\mathbf{b} = (1, 2, 0, -1)$ onto the subspace $W$ spanned by these vectors.

**26.** $\mathbf{v}_{1} = \left(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\right)$, $\mathbf{v}_{2} = \left(\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}, -\frac{1}{2}\right)$, $\mathbf{v}_{3} = \left(\frac{1}{2}, -\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}\right)$

## Hint

For an orthonormal basis, the projection is $\langle\mathbf{b}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{b}, \mathbf{v}_{2}\rangle\mathbf{v}_{2} + \langle\mathbf{b}, \mathbf{v}_{3}\rangle\mathbf{v}_{3}$ by Theorem 6.3.4(b).

## Solution

The basis is orthonormal, so
$$\operatorname{proj}_{W}\mathbf{b} = \langle\mathbf{b}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{b}, \mathbf{v}_{2}\rangle\mathbf{v}_{2} + \langle\mathbf{b}, \mathbf{v}_{3}\rangle\mathbf{v}_{3}.$$
The coefficients are
$$\langle\mathbf{b}, \mathbf{v}_{1}\rangle = \frac{1}{2} + 1 + 0 - \frac{1}{2} = 1, \qquad \langle\mathbf{b}, \mathbf{v}_{2}\rangle = \frac{1}{2} + 1 + 0 + \frac{1}{2} = 2, \qquad \langle\mathbf{b}, \mathbf{v}_{3}\rangle = \frac{1}{2} - 1 + 0 + \frac{1}{2} = 0.$$
Then
$$\operatorname{proj}_{W}\mathbf{b} = \mathbf{v}_{1} + 2\mathbf{v}_{2} = \left(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\right) + (1, 1, -1, -1) = \left(\frac{3}{2}, \frac{3}{2}, -\frac{1}{2}, -\frac{1}{2}\right).$$
