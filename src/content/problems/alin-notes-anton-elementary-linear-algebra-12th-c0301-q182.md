---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0301-q182"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.3 (Complex Vector Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0301"
question_number: 182
question_label: "5.3 Exercise 31"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 337 / book p. 323)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove part (c) of Theorem 5.3.1.

## Hint

Part (c) of Theorem 5.3.1 is $\overline{\mathbf{u} + \mathbf{v}} = \overline{\mathbf{u}} + \overline{\mathbf{v}}$. Compare the two vectors entry by entry.

## Solution

Let $\mathbf{u}$ and $\mathbf{v}$ be vectors in $\mathbb{C}^n$. For each index $j$,

$$\overline{(\mathbf{u} + \mathbf{v})_j} = \overline{u_j + v_j} = \overline{u_j} + \overline{v_j} = (\overline{\mathbf{u}})_j + (\overline{\mathbf{v}})_j = (\overline{\mathbf{u}} + \overline{\mathbf{v}})_j,$$

where the middle step uses the property $\overline{z + w} = \bar{z} + \bar{w}$ of complex numbers. Every entry of $\overline{\mathbf{u} + \mathbf{v}}$ equals the corresponding entry of $\overline{\mathbf{u}} + \overline{\mathbf{v}}$, so the two vectors are equal:

$$\overline{\mathbf{u} + \mathbf{v}} = \overline{\mathbf{u}} + \overline{\mathbf{v}}.$$
