---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q64"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 64
question_label: "34"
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

Prove the following identities.

(a) $(\mathbf{u} + k\mathbf{v}) \times \mathbf{v} = \mathbf{u} \times \mathbf{v}$

(b) $\mathbf{u} \cdot (\mathbf{v} \times \mathbf{z}) = -(\mathbf{u} \times \mathbf{z}) \cdot \mathbf{v}$

## Hint

For (a) expand and use $\mathbf{v} \times \mathbf{v} = \mathbf{0}$. For (b) interpret both sides as 3 by 3 determinants.

## Solution

(a) By distributivity and Theorem 3.5.2(f),
$$(\mathbf{u} + k\mathbf{v}) \times \mathbf{v} = \mathbf{u} \times \mathbf{v} + k(\mathbf{v} \times \mathbf{v}) = \mathbf{u} \times \mathbf{v} + k\mathbf{0} = \mathbf{u} \times \mathbf{v}.$$

(b) Both sides are scalar triple products. The left side is the determinant with rows $\mathbf{u}$, $\mathbf{v}$, $\mathbf{z}$. The right side is $-(\mathbf{u} \times \mathbf{z}) \cdot \mathbf{v} = -\mathbf{v} \cdot (\mathbf{u} \times \mathbf{z}) = -\det[\mathbf{v}, \mathbf{u}, \mathbf{z}]$, and swapping the first two rows of $\det[\mathbf{u}, \mathbf{v}, \mathbf{z}]$ gives $\det[\mathbf{v}, \mathbf{u}, \mathbf{z}] = -\det[\mathbf{u}, \mathbf{v}, \mathbf{z}]$. Hence the right side equals $\det[\mathbf{u}, \mathbf{v}, \mathbf{z}]$, which is the left side.
