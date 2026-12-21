---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q51"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 48
question_label: "48"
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

48. Prove that the eigenvalues of a Hermitian matrix are real.

## Hint

For $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$, multiply on the left by $\mathbf{v}^{*}$ and use $A = A^{*}$ to show $\lambda\|\mathbf{v}\|^2$ is a real number.

## Solution

Let $A$ be Hermitian, $A = A^{*}$, and let $A\mathbf{v} = \lambda\mathbf{v}$ with $\mathbf{v} \neq \mathbf{0}$. Multiplying by $\mathbf{v}^{*}$ on the left,
$$\mathbf{v}^{*}A\mathbf{v} = \lambda\,\mathbf{v}^{*}\mathbf{v} = \lambda\|\mathbf{v}\|^2.$$
The scalar $\mathbf{v}^{*}A\mathbf{v}$ is real, because it equals its own conjugate:
$$\left(\mathbf{v}^{*}A\mathbf{v}\right)^{*} = \mathbf{v}^{*}A^{*}\mathbf{v} = \mathbf{v}^{*}A\mathbf{v}.$$
Therefore
$$\lambda = \frac{\mathbf{v}^{*}A\mathbf{v}}{\|\mathbf{v}\|^2}$$
is real, since it is a real number divided by the positive real number $\|\mathbf{v}\|^2$.
