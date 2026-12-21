---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 63
question_label: "33"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 213)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{u}$, $\mathbf{v}$, and $\mathbf{w}$ be nonzero vectors in 3-space with the same initial point, but such that no two of them are collinear. Prove that

(a) $\mathbf{u} \times (\mathbf{v} \times \mathbf{w})$ lies in the plane determined by $\mathbf{v}$ and $\mathbf{w}$.

(b) $(\mathbf{u} \times \mathbf{v}) \times \mathbf{w}$ lies in the plane determined by $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Use the vector triple product identities of Theorem 3.5.1(d) and (e).

## Solution

(a) By Theorem 3.5.1(d),
$$\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w},$$
which is a linear combination of $\mathbf{v}$ and $\mathbf{w}$, hence lies in the plane they determine (they are noncollinear, so that plane is well defined).

(b) By Theorem 3.5.1(e),
$$(\mathbf{u} \times \mathbf{v}) \times \mathbf{w} = (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{v} \cdot \mathbf{w})\mathbf{u},$$
which is a linear combination of $\mathbf{u}$ and $\mathbf{v}$, hence lies in the plane they determine.
