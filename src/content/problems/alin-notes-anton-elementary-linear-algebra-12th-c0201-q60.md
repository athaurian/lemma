---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 60
question_label: "30"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{a} = (a_1, a_2, a_3)$, $\mathbf{b} = (b_1, b_2, b_3)$, $\mathbf{c} = (c_1, c_2, c_3)$, and $\mathbf{d} = (d_1, d_2, d_3)$. Show that
$$(\mathbf{a} + \mathbf{d}) \cdot (\mathbf{b} \times \mathbf{c}) = \mathbf{a} \cdot (\mathbf{b} \times \mathbf{c}) + \mathbf{d} \cdot (\mathbf{b} \times \mathbf{c}).$$

## Hint

Write both sides in components, or use bilinearity of the dot product.

## Solution

The dot product is linear in its first argument: for any vector $\mathbf{z}$,
$$(\mathbf{a} + \mathbf{d}) \cdot \mathbf{z} = \mathbf{a} \cdot \mathbf{z} + \mathbf{d} \cdot \mathbf{z}.$$
Taking $\mathbf{z} = \mathbf{b} \times \mathbf{c}$ gives the identity. In components, the left side is
$$(a_1 + d_1) z_1 + (a_2 + d_2) z_2 + (a_3 + d_3) z_3 = (a_1 z_1 + a_2 z_2 + a_3 z_3) + (d_1 z_1 + d_2 z_2 + d_3 z_3),$$
which is exactly the right side with $\mathbf{z} = \mathbf{b} \times \mathbf{c}$.
