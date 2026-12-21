---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q72"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 72
question_label: "42"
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

Prove:

(a) Prove (b) of Theorem 3.5.2.

(b) Prove (c) of Theorem 3.5.2.

(c) Prove (d) of Theorem 3.5.2.

(d) Prove (e) of Theorem 3.5.2.

(e) Prove (f) of Theorem 3.5.2.

## Hint

All parts follow from the component formula for the cross product and properties of real numbers.

## Solution

Write $\mathbf{u} = (u_1, u_2, u_3)$, $\mathbf{v} = (v_1, v_2, v_3)$, $\mathbf{w} = (w_1, w_2, w_3)$.

(a) The first component of $\mathbf{u} \times (\mathbf{v} + \mathbf{w})$ is
$$u_2(v_3 + w_3) - u_3(v_2 + w_2) = (u_2v_3 - u_3v_2) + (u_2w_3 - u_3w_2),$$
which is the first component of $(\mathbf{u} \times \mathbf{v}) + (\mathbf{u} \times \mathbf{w})$. The other two components are analogous.

(b) $(\mathbf{u} + \mathbf{v}) \times \mathbf{w} = -\,\mathbf{w} \times (\mathbf{u} + \mathbf{v}) = -(\mathbf{w} \times \mathbf{u} + \mathbf{w} \times \mathbf{v}) = \mathbf{u} \times \mathbf{w} + \mathbf{v} \times \mathbf{w}$ using part (a) and anticommutativity.

(c) Each component is homogeneous of degree one in the pair $(\mathbf{u}, \mathbf{v})$, for example
$$k(u_2v_3 - u_3v_2) = (ku_2)v_3 - (ku_3)v_2 = u_2(kv_3) - u_3(kv_2),$$
so $k(\mathbf{u} \times \mathbf{v}) = (k\mathbf{u}) \times \mathbf{v} = \mathbf{u} \times (k\mathbf{v})$.

(d) Every component of $\mathbf{u} \times \mathbf{0}$ contains a factor $0$, so $\mathbf{u} \times \mathbf{0} = \mathbf{0}$, and similarly $\mathbf{0} \times \mathbf{u} = \mathbf{0}$.

(e) $\mathbf{u} \times \mathbf{u}$ has first component $u_2u_3 - u_3u_2 = 0$, and the other components vanish likewise.
