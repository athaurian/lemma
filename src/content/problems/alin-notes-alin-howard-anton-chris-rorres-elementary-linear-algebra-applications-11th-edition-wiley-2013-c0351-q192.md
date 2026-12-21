---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q192"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q192.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 390 / book p. 376)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19-22, let $R^{3}$ have the Euclidean inner product.

(a) Find the orthogonal projection of $\mathbf{u}$ onto the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$.

(b) Find the component of $\mathbf{u}$ orthogonal to the plane spanned by the vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$, and confirm that this component is orthogonal to the plane.

**22.** $\mathbf{u} = (1, 0, 2)$, $\mathbf{v}_{1} = (3, 1, 2)$, $\mathbf{v}_{2} = (-1, 1, 1)$

## Hint

The vectors $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$ are orthogonal but not unit vectors, so use Theorem 6.3.4(a), dividing each inner product by the squared norm of the corresponding basis vector.

## Solution

The vectors are orthogonal, since $\mathbf{v}_{1} \cdot \mathbf{v}_{2} = -3 + 1 + 2 = 0$, with $\|\mathbf{v}_{1}\|^{2} = 14$ and $\|\mathbf{v}_{2}\|^{2} = 3$. They span the plane $W$. The necessary inner products are
$$\langle\mathbf{u}, \mathbf{v}_{1}\rangle = 3 + 0 + 4 = 7, \qquad \langle\mathbf{u}, \mathbf{v}_{2}\rangle = -1 + 0 + 2 = 1.$$

(a) $\operatorname{proj}_{W}\mathbf{u} = \frac{7}{14}\mathbf{v}_{1} + \frac{1}{3}\mathbf{v}_{2} = \left(\frac{3}{2}, \frac{1}{2}, 1\right) + \left(-\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right) = \left(\frac{7}{6}, \frac{5}{6}, \frac{4}{3}\right)$.

(b) $\mathbf{u} - \operatorname{proj}_{W}\mathbf{u} = \left(-\frac{1}{6}, -\frac{5}{6}, \frac{2}{3}\right)$.

Check: $\left(-\frac{1}{6}, -\frac{5}{6}, \frac{2}{3}\right) \cdot \mathbf{v}_{1} = -\frac{1}{2} - \frac{5}{6} + \frac{4}{3} = 0$ and $\left(-\frac{1}{6}, -\frac{5}{6}, \frac{2}{3}\right) \cdot \mathbf{v}_{2} = \frac{1}{6} - \frac{5}{6} + \frac{2}{3} = 0$, so the component is orthogonal to the plane.
