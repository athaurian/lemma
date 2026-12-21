---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
---

## Problem

40. Prove that the eigenvalues of a skew-Hermitian matrix are either zero or pure imaginary.

## Hint

Let $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$, take the conjugate transpose of both sides, and use $A^{*} = -A$.

## Solution

Let $A$ be skew-Hermitian, so $A^{*} = -A$, and let $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Taking the conjugate transpose of both sides gives
$$\mathbf{v}^{*}A^{*} = \bar\lambda\,\mathbf{v}^{*}, \qquad \text{that is,} \qquad -\mathbf{v}^{*}A = \bar\lambda\,\mathbf{v}^{*}.$$
Multiplying on the right by $\mathbf{v}$,
$$-\mathbf{v}^{*}A\mathbf{v} = \bar\lambda\,(\mathbf{v}^{*}\mathbf{v}).$$
Since $A\mathbf{v} = \lambda\mathbf{v}$, we have $\mathbf{v}^{*}A\mathbf{v} = \lambda(\mathbf{v}^{*}\mathbf{v})$, hence
$$-\lambda\|\mathbf{v}\|^2 = \bar\lambda\|\mathbf{v}\|^2.$$
Because $\|\mathbf{v}\|^2 > 0$, it follows that $\bar\lambda = -\lambda$, which forces $\lambda$ to be either zero or pure imaginary.
