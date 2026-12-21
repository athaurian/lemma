---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q129"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es32"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 185 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 15-16, determine whether the expression makes sense mathematically. If not, explain why.

15. a. $\mathbf{u} \cdot (\mathbf{v} \cdot \mathbf{w})$ b. $\mathbf{u} \cdot (\mathbf{v} + \mathbf{w})$ c. $\|\mathbf{u} \cdot \mathbf{v}\|$ d. $(\mathbf{u} \cdot \mathbf{v}) - \|\mathbf{u}\|$

## Hint

A dot product takes two vectors and returns a scalar. A norm takes a vector and returns a scalar.

## Solution

a. Does not make sense. $\mathbf{v}\cdot\mathbf{w}$ is a scalar, and the dot product of a vector with a scalar is not defined.

b. Makes sense. $\mathbf{v} + \mathbf{w}$ is a vector and $\mathbf{u}$ is a vector, so their dot product is a scalar.

c. Does not make sense. $\mathbf{u}\cdot\mathbf{v}$ is already a scalar, and the norm is defined only for vectors.

d. Makes sense. Both $\mathbf{u}\cdot\mathbf{v}$ and $\|\mathbf{u}\|$ are scalars, so the subtraction is defined.
