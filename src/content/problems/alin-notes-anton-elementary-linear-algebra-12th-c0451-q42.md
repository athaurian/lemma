---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 42
question_label: "7.5 Exercise 42"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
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

Working with Proofs. Prove that if $\mathbf{u}$ is a nonzero vector in $\mathbb{C}^{n}$ that is expressed in column form, then $P = \mathbf{u}\mathbf{u}^{*}$ is Hermitian.

## Hint

Use $(XY)^{*} = Y^{*}X^{*}$ and $(\mathbf{u}^{*})^{*} = \mathbf{u}$.

## Solution

Using the product rule for the conjugate transpose,
$$P^{*} = (\mathbf{u}\mathbf{u}^{*})^{*} = (\mathbf{u}^{*})^{*}\mathbf{u}^{*} = \mathbf{u}\mathbf{u}^{*} = P.$$
Hence $P$ is Hermitian.
