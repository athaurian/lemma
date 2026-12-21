---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.1 (Orthogonal Matrices)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 71
question_label: "7.1 Exercise 22"
points: null
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 420 / book p. 406)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

22. Can an orthogonal operator $T_A: \mathbb{R}^n \to \mathbb{R}^n$ map nonzero vectors that are not orthogonal into orthogonal vectors? Justify your answer.

## Hint

An orthogonal operator preserves inner products, $\langle A\mathbf{v}, A\mathbf{w}\rangle = \langle \mathbf{v}, \mathbf{w}\rangle$. Recall also that $A$ is invertible.

## Solution

No. If $A$ is orthogonal, then for all vectors $\mathbf{v}$ and $\mathbf{w}$,
$$\langle A\mathbf{v}, A\mathbf{w}\rangle = (A\mathbf{v})^T(A\mathbf{w}) = \mathbf{v}^TA^TA\mathbf{w} = \mathbf{v}^T\mathbf{w} = \langle \mathbf{v}, \mathbf{w}\rangle.$$
Suppose $\mathbf{v}$ and $\mathbf{w}$ are nonzero and not orthogonal, so $\langle \mathbf{v}, \mathbf{w}\rangle \neq 0$. Then $\langle A\mathbf{v}, A\mathbf{w}\rangle \neq 0$, so $A\mathbf{v}$ and $A\mathbf{w}$ are not orthogonal. The images are nonzero because $A$ is invertible and $\mathbf{v}, \mathbf{w} \neq \mathbf{0}$.
