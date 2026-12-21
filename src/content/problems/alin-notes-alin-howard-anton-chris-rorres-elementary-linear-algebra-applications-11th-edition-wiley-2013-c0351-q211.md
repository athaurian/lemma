---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q211"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 391 / book p. 377)"
rubric_files: []
has_diagram: false
---

## Problem

This exercise illustrates that the orthogonal projection resulting from Formula (12) in Theorem 6.3.4 does not depend on which orthogonal basis vectors are used.

(a) Let $R^{3}$ have the Euclidean inner product, and let $W$ be the subspace of $R^{3}$ spanned by the orthogonal vectors $\mathbf{v}_{1} = (1, 0, 1)$ and $\mathbf{v}_{2} = (0, 1, 0)$. Show that the orthogonal vectors $\mathbf{v}'_{1} = (1, 1, 1)$ and $\mathbf{v}'_{2} = (1, -2, 1)$ span the same subspace $W$.

(b) Let $\mathbf{u} = (-3, 1, 7)$ and show that the same vector $\operatorname{proj}_{W}\mathbf{u}$ results regardless of which of the bases in part (a) is used for its computation.

## Hint

For (a), write each primed vector as a linear combination of $\mathbf{v}_{1}$ and $\mathbf{v}_{2}$, and count dimensions. For (b), apply Formula (12) with each basis and compare.

## Solution

(a) We have
$$\mathbf{v}'_{1} = (1, 1, 1) = \mathbf{v}_{1} + \mathbf{v}_{2}, \qquad \mathbf{v}'_{2} = (1, -2, 1) = \mathbf{v}_{1} - 2\mathbf{v}_{2},$$
so both primed vectors lie in $W$. They are nonzero and orthogonal, since $\mathbf{v}'_{1} \cdot \mathbf{v}'_{2} = 1 - 2 + 1 = 0$, so they are linearly independent. Since $W$ has dimension $2$, they span $W$.

(b) Using $\{\mathbf{v}_{1}, \mathbf{v}_{2}\}$, with $\mathbf{u} \cdot \mathbf{v}_{1} = -3 + 0 + 7 = 4$, $\|\mathbf{v}_{1}\|^{2} = 2$, and $\mathbf{u} \cdot \mathbf{v}_{2} = 1$, $\|\mathbf{v}_{2}\|^{2} = 1$:
$$\operatorname{proj}_{W}\mathbf{u} = \frac{4}{2}(1, 0, 1) + \frac{1}{1}(0, 1, 0) = (2, 1, 2).$$
Using $\{\mathbf{v}'_{1}, \mathbf{v}'_{2}\}$, with $\mathbf{u} \cdot \mathbf{v}'_{1} = -3 + 1 + 7 = 5$, $\|\mathbf{v}'_{1}\|^{2} = 3$, and $\mathbf{u} \cdot \mathbf{v}'_{2} = -3 - 2 + 7 = 2$, $\|\mathbf{v}'_{2}\|^{2} = 6$:
$$\operatorname{proj}_{W}\mathbf{u} = \frac{5}{3}(1, 1, 1) + \frac{2}{6}(1, -2, 1) = \left(\frac{5}{3} + \frac{1}{3}, \frac{5}{3} - \frac{2}{3}, \frac{5}{3} + \frac{1}{3}\right) = (2, 1, 2).$$
Both bases give the same projection.
