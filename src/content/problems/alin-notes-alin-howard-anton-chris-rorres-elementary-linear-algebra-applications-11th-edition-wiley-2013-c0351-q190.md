---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q190"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q190.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-22, let $R^{3}$ have the Euclidean inner product.

(a) Find the orthogonal projection of $\mathbf{u}$ onto the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$.

(b) Find the component of $\mathbf{u}$ orthogonal to the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$, and confirm that this component is orthogonal to the plane.

**20.** $\mathbf{u} = (3, -1, 2)$, $\mathbf{v}_{1} = \left(\frac{1}{\sqrt{6}}, \frac{1}{\sqrt{6}}, -\frac{2}{\sqrt{6}}\right)$, $\mathbf{v}_{2} = \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}\right)$

## Hint

The vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthonormal, so Theorem 6.3.4(b) gives the projection as $\langle\mathbf{u}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{u}, \mathbf{v}_{2}\rangle\mathbf{v}_{2}$. Subtract it from $\mathbf{u}$ for the orthogonal component.

## Solution

The vectors are orthogonal, since $\frac{1}{\sqrt{18}} + \frac{1}{\sqrt{18}} - \frac{2}{\sqrt{18}} = 0$, and each has norm $1$, so they form an orthonormal basis of the plane $W$. The coefficients are
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = \frac{3 - 1 - 4}{\sqrt{6}} = -\frac{2}{\sqrt{6}}, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = \frac{3 - 1 + 2}{\sqrt{3}} = \frac{4}{\sqrt{3}}.$$

(a) $\operatorname{proj}_{W}\mathbf{u} = -\frac{2}{\sqrt{6}}\mathbf{v}_{1} + \frac{4}{\sqrt{3}}\mathbf{v}_{2} = \left(-\frac{1}{3}, -\frac{1}{3}, \frac{2}{3}\right) + \left(\frac{4}{3}, \frac{4}{3}, \frac{4}{3}\right) = (1, 1, 2)$.

(b) $\mathbf{u} - \operatorname{proj}_{W}\mathbf{u} = (2, -2, 0)$.

Check: $(2, -2, 0) \cdot \mathbf{v}_{1} = \frac{2 - 2 + 0}{\sqrt{6}} = 0$ and $(2, -2, 0) \cdot \mathbf{v}_{2} = \frac{2 - 2 + 0}{\sqrt{3}} = 0$, so the component is orthogonal to the plane.
