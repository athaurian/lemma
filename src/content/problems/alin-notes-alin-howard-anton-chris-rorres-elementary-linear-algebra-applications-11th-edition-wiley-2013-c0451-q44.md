---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q44"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

41. Prove that the eigenvalues of a unitary matrix have modulus $1$.

## Hint

Unitary matrices preserve length: $\|A\mathbf{v}\| = \|\mathbf{v}\|$. Apply this to an eigenvector.

## Solution

Let $A$ be unitary and $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Since $A^{*}A = I$,
$$\|A\mathbf{v}\|^2 = (A\mathbf{v})^{*}(A\mathbf{v}) = \mathbf{v}^{*}A^{*}A\mathbf{v} = \mathbf{v}^{*}\mathbf{v} = \|\mathbf{v}\|^2.$$
On the other hand $A\mathbf{v} = \lambda\mathbf{v}$, so $\|A\mathbf{v}\|^2 = |\lambda|^2\|\mathbf{v}\|^2$. Therefore
$$|\lambda|^2\|\mathbf{v}\|^2 = \|\mathbf{v}\|^2,$$
and since $\|\mathbf{v}\|^2 > 0$ we get $|\lambda|^2 = 1$, hence $|\lambda| = 1$.
