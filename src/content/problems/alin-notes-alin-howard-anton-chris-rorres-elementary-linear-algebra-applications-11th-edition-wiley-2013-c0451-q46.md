---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.5 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex75"
question_number: 43
question_label: "43"
language: "en"
topics:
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

43. Prove that if $\mathbf{u}$ is a unit vector in $\mathbb{C}^{n}$ that is expressed in column form, then $H = I - 2\mathbf{u}\mathbf{u}^{*}$ is Hermitian and unitary.

## Hint

Use Exercise 42 for Hermitian, and for unitary compute $H^{*}H$ remembering that $\mathbf{u}^{*}\mathbf{u} = \|\mathbf{u}\|^2 = 1$.

## Solution

Since $(\mathbf{u}\mathbf{u}^{*})^{*} = \mathbf{u}\mathbf{u}^{*}$ (Exercise 42) and $I^{*} = I$,
$$H^{*} = I^{*} - 2(\mathbf{u}\mathbf{u}^{*})^{*} = I - 2\mathbf{u}\mathbf{u}^{*} = H,$$
so $H$ is Hermitian.

For unitarity, use $H^{*} = H$ and $\mathbf{u}^{*}\mathbf{u} = \|\mathbf{u}\|^2 = 1$:
$$H^{*}H = H^2 = (I - 2\mathbf{u}\mathbf{u}^{*})(I - 2\mathbf{u}\mathbf{u}^{*}) = I - 4\mathbf{u}\mathbf{u}^{*} + 4\mathbf{u}(\mathbf{u}^{*}\mathbf{u})\mathbf{u}^{*} = I - 4\mathbf{u}\mathbf{u}^{*} + 4\mathbf{u}\mathbf{u}^{*} = I.$$
Since $H^{*}H = I$ (and $H$ is square), $H$ is unitary as well.
