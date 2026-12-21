---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 43
question_label: "7.5 Exercise 43"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 458 / book p. 444)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Working with Proofs. Prove that if $\mathbf{u}$ is a unit vector in $\mathbb{C}^{n}$ that is expressed in column form, then $H = I - 2\mathbf{u}\mathbf{u}^{*}$ is Hermitian and unitary.

## Hint

First show $(\mathbf{u}\mathbf{u}^{*})^{*} = \mathbf{u}\mathbf{u}^{*}$ and $\mathbf{u}^{*}\mathbf{u} = 1$, then compute $H^{*}H$.

## Solution

Since $\mathbf{u}^{*}\mathbf{u} = \|\mathbf{u}\|^{2} = 1$ and $(\mathbf{u}\mathbf{u}^{*})^{*} = \mathbf{u}\mathbf{u}^{*}$,
$$H^{*} = I^{*} - 2(\mathbf{u}\mathbf{u}^{*})^{*} = I - 2\mathbf{u}\mathbf{u}^{*} = H,$$
so $H$ is Hermitian. It is unitary because
$$H^{*}H = H^{2} = (I-2\mathbf{u}\mathbf{u}^{*})^{2} = I - 4\mathbf{u}\mathbf{u}^{*} + 4\mathbf{u}\mathbf{u}^{*}\mathbf{u}\mathbf{u}^{*} = I - 4\mathbf{u}\mathbf{u}^{*} + 4\mathbf{u}(\mathbf{u}^{*}\mathbf{u})\mathbf{u}^{*} = I - 4\mathbf{u}\mathbf{u}^{*} + 4\mathbf{u}\mathbf{u}^{*} = I.$$
