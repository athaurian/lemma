---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q195.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 25-26, the vectors $\mathbf{v}_{1}$, $\mathbf{v}_{2}$, and $\mathbf{v}_{3}$ are orthonormal with respect to the Euclidean inner product on $R^{4}$. Find the orthogonal projection of $\mathbf{b} = (1, 2, 0, -1)$ onto the subspace $W$ spanned by these vectors.

**25.** $\mathbf{v}_{1} = \left(0, \frac{1}{\sqrt{18}}, -\frac{4}{\sqrt{18}}, -\frac{1}{\sqrt{18}}\right)$, $\mathbf{v}_{2} = \left(\frac{1}{2}, \frac{5}{6}, \frac{1}{6}, \frac{1}{6}\right)$, $\mathbf{v}_{3} = \left(\frac{1}{\sqrt{18}}, 0, \frac{1}{\sqrt{18}}, -\frac{4}{\sqrt{18}}\right)$

## Hint

For an orthonormal basis, the projection is $\langle\mathbf{b}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{b}, \mathbf{v}_{2}\rangle\mathbf{v}_{2} + \langle\mathbf{b}, \mathbf{v}_{3}\rangle\mathbf{v}_{3}$ by Theorem 6.3.4(b).

## Solution

The basis is orthonormal, so
$$\operatorname{proj}_{W}\mathbf{b} = \langle\mathbf{b}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{b}, \mathbf{v}_{2}\rangle\mathbf{v}_{2} + \langle\mathbf{b}, \mathbf{v}_{3}\rangle\mathbf{v}_{3}.$$
The coefficients are
$$\langle\mathbf{b}, \mathbf{v}_{1}\rangle = \frac{2 + 0 + 1}{\sqrt{18}} = \frac{1}{\sqrt{2}}, \qquad \langle\mathbf{b}, \mathbf{v}_{2}\rangle = \frac{1}{2} + \frac{10}{6} + 0 - \frac{1}{6} = 2, \qquad \langle\mathbf{b}, \mathbf{v}_{3}\rangle = \frac{1 + 0 + 4}{\sqrt{18}} = \frac{5\sqrt{2}}{6}.$$
Then
$$\operatorname{proj}_{W}\mathbf{b} = \frac{1}{\sqrt{2}}\mathbf{v}_{1} + 2\mathbf{v}_{2} + \frac{5\sqrt{2}}{6}\mathbf{v}_{3} = \left(0, \frac{1}{6}, -\frac{2}{3}, -\frac{1}{6}\right) + \left(1, \frac{5}{3}, \frac{1}{3}, \frac{1}{3}\right) + \left(\frac{5}{18}, 0, \frac{5}{18}, -\frac{10}{9}\right) = \left(\frac{23}{18}, \frac{11}{6}, -\frac{1}{18}, -\frac{17}{18}\right).$$
As a check, $\mathbf{b} - \operatorname{proj}_{W}\mathbf{b} = \left(-\frac{5}{18}, \frac{1}{6}, \frac{1}{18}, -\frac{1}{18}\right)$ is orthogonal to each basis vector.
