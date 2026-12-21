---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q189"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q189.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-22, let $R^{3}$ have the Euclidean inner product.

(a) Find the orthogonal projection of $\mathbf{u}$ onto the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$.

(b) Find the component of $\mathbf{u}$ orthogonal to the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$, and confirm that this component is orthogonal to the plane.

**19.** $\mathbf{u} = (4, 2, 1)$, $\mathbf{v}_{1} = \left(\frac{1}{3}, \frac{2}{3}, -\frac{2}{3}\right)$, $\mathbf{v}_{2} = \left(\frac{2}{3}, \frac{1}{3}, \frac{2}{3}\right)$

## Hint

The vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthonormal, so Theorem 6.3.4(b) gives the projection as $\langle\mathbf{u}, \mathbf{v}_{1}\rangle\mathbf{v}_{1} + \langle\mathbf{u}, \mathbf{v}_{2}\rangle\mathbf{v}_{2}$. Subtract it from $\mathbf{u}$ for the orthogonal component.

## Solution

First note that $\mathbf{v}_{1} \cdot \mathbf{v}_{2} = \frac{2}{9} + \frac{2}{9} - \frac{4}{9} = 0$ and that each vector has norm $1$, so $\{\mathbf{v}_{1}, \mathbf{v}_{2}\}$ is an orthonormal basis of the plane $W$. The coefficients are
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = \frac{4}{3} + \frac{4}{3} - \frac{2}{3} = 2, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = \frac{8}{3} + \frac{2}{3} + \frac{2}{3} = 4.$$

(a) $\operatorname{proj}_{W}\mathbf{u} = 2\mathbf{v}_{1} + 4\mathbf{v}_{2} = \left(\frac{2}{3}, \frac{4}{3}, -\frac{4}{3}\right) + \left(\frac{8}{3}, \frac{4}{3}, \frac{8}{3}\right) = \left(\frac{10}{3}, \frac{8}{3}, \frac{4}{3}\right)$.

(b) $\mathbf{u} - \operatorname{proj}_{W}\mathbf{u} = \left(\frac{2}{3}, -\frac{2}{3}, -\frac{1}{3}\right)$.

Check: $\left(\frac{2}{3}, -\frac{2}{3}, -\frac{1}{3}\right) \cdot \mathbf{v}_{1} = \frac{2}{9} - \frac{4}{9} + \frac{2}{9} = 0$ and $\left(\frac{2}{3}, -\frac{2}{3}, -\frac{1}{3}\right) \cdot \mathbf{v}_{2} = \frac{4}{9} - \frac{2}{9} - \frac{2}{9} = 0$, so the component is orthogonal to the plane.
