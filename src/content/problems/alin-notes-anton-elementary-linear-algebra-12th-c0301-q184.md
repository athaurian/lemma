---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 184
question_label: "5.3 Exercise 33"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $\mathbb{C}^n$, then

$$\mathbf{u}\cdot\mathbf{v} = \frac{1}{4}\|\mathbf{u}+\mathbf{v}\|^{2} - \frac{1}{4}\|\mathbf{u}-\mathbf{v}\|^{2} + \frac{i}{4}\|\mathbf{u}+i\mathbf{v}\|^{2} - \frac{i}{4}\|\mathbf{u}-i\mathbf{v}\|^{2}.$$

## Hint

Expand each squared norm with $\|\mathbf{x}\|^2 = \mathbf{x}\cdot\mathbf{x}$, keep $s = \mathbf{u}\cdot\mathbf{v}$ and $\bar{s} = \mathbf{v}\cdot\mathbf{u}$, and use $\mathbf{u}\cdot(i\mathbf{v}) = -i s$ and $(i\mathbf{v})\cdot\mathbf{u} = i\bar{s}$.

## Solution

Let $s = \mathbf{u}\cdot\mathbf{v}$, so $\mathbf{v}\cdot\mathbf{u} = \bar{s}$. Expanding each squared norm,

$$\|\mathbf{u}+\mathbf{v}\|^{2} = \|\mathbf{u}\|^{2} + s + \bar{s} + \|\mathbf{v}\|^{2}, \qquad \|\mathbf{u}-\mathbf{v}\|^{2} = \|\mathbf{u}\|^{2} - s - \bar{s} + \|\mathbf{v}\|^{2}.$$

Subtracting and multiplying by $1/4$,

$$\frac{1}{4}\|\mathbf{u}+\mathbf{v}\|^{2} - \frac{1}{4}\|\mathbf{u}-\mathbf{v}\|^{2} = \frac{1}{4}(2s + 2\bar{s}) = \frac{s + \bar{s}}{2}.$$

For the remaining terms, use $\mathbf{u}\cdot(i\mathbf{v}) = \bar{i}\,s = -is$ and $(i\mathbf{v})\cdot\mathbf{u} = i(\mathbf{v}\cdot\mathbf{u}) = i\bar{s}$:

$$\|\mathbf{u}+i\mathbf{v}\|^{2} = \|\mathbf{u}\|^{2} - is + i\bar{s} + \|\mathbf{v}\|^{2}, \qquad \|\mathbf{u}-i\mathbf{v}\|^{2} = \|\mathbf{u}\|^{2} + is - i\bar{s} + \|\mathbf{v}\|^{2}.$$

Subtracting and multiplying by $i/4$,

$$\frac{i}{4}\|\mathbf{u}+i\mathbf{v}\|^{2} - \frac{i}{4}\|\mathbf{u}-i\mathbf{v}\|^{2} = \frac{i}{4}(-2is + 2i\bar{s}) = \frac{s - \bar{s}}{2}.$$

Adding the two results,

$$\frac{s + \bar{s}}{2} + \frac{s - \bar{s}}{2} = s = \mathbf{u}\cdot\mathbf{v},$$

which is the identity to prove.
