---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q164"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 164
question_label: "5.3 Exercise 13"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0301-q164.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 336 / book p. 322)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Compute $(\mathbf{u}\cdot\mathbf{v}) - \mathbf{w}\cdot\mathbf{u}$ for the vectors $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ in Exercise 11.

## Hint

Reuse the dot products from Exercise 11, and recall $\mathbf{w}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{w}}$.

## Solution

In Exercise 11, $\mathbf{u}\cdot\mathbf{v} = -1 + i$ and $\mathbf{u}\cdot\mathbf{w} = 18 - 7i$. By the antisymmetry property,

$$\mathbf{w}\cdot\mathbf{u} = \overline{\mathbf{u}\cdot\mathbf{w}} = 18 + 7i.$$

Therefore

$$(\mathbf{u}\cdot\mathbf{v}) - \mathbf{w}\cdot\mathbf{u} = (-1 + i) - (18 + 7i) = -19 - 6i.$$
