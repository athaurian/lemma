---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0451-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.5 (Hermitian, Unitary, and Normal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0451"
question_number: 28
question_label: "7.5 Exercise 28"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 457 / book p. 443)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $A$ is an $n \times n$ matrix with complex entries, and if $\mathbf{u}$ and $\mathbf{v}$ are vectors in $\mathbb{C}^{n}$ that are expressed in column form, then
$$A\mathbf{u} \cdot \mathbf{v} = \mathbf{u} \cdot A^{*}\mathbf{v} \quad \text{and} \quad \mathbf{u} \cdot A\mathbf{v} = A^{*}\mathbf{u} \cdot \mathbf{v}.$$

## Hint

Use the identity $\mathbf{x} \cdot \mathbf{y} = \mathbf{y}^{*}\mathbf{x}$ for the complex Euclidean inner product.

## Solution

For column vectors in $\mathbb{C}^{n}$ the complex Euclidean inner product satisfies $\mathbf{x} \cdot \mathbf{y} = \mathbf{y}^{*}\mathbf{x}$. Then
$$A\mathbf{u} \cdot \mathbf{v} = \mathbf{v}^{*}(A\mathbf{u}) = (\mathbf{v}^{*}A)\mathbf{u} = (A^{*}\mathbf{v})^{*}\mathbf{u} = \mathbf{u} \cdot A^{*}\mathbf{v}.$$
Applying the same identity with $A$ in place of $A^{*}$ (and using $(A^{*})^{*} = A$),
$$\mathbf{u} \cdot A\mathbf{v} = (A\mathbf{v})^{*}\mathbf{u} = \mathbf{v}^{*}A^{*}\mathbf{u} = (A^{*}\mathbf{u})^{*}\mathbf{v} = A^{*}\mathbf{u} \cdot \mathbf{v}.$$
