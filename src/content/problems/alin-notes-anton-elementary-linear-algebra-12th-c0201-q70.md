---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0201-q70"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-anton-12e-es35"
question_number: 70
question_label: "40"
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

Prove part (d) of Theorem 3.5.1. [Hint: First prove the result in the case where $\mathbf{w} = \mathbf{i} = (1, 0, 0)$, then when $\mathbf{w} = \mathbf{j} = (0, 1, 0)$, and then when $\mathbf{w} = \mathbf{k} = (0, 0, 1)$. Finally, prove it for an arbitrary vector $\mathbf{w} = (w_1, w_2, w_3)$ by writing $\mathbf{w} = w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$.]

## Hint

Theorem 3.5.1(d) states $\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w}$. Prove it for the standard unit vectors and then extend by linearity in $\mathbf{w}$.

## Solution

Write $\mathbf{u} = (u_1, u_2, u_3)$ and $\mathbf{v} = (v_1, v_2, v_3)$.

For $\mathbf{w} = \mathbf{i}$: $\mathbf{v} \times \mathbf{i} = (0, v_3, -v_2)$, so
$$\mathbf{u} \times (\mathbf{v} \times \mathbf{i}) = (u_2(-v_2) - u_3 v_3,\ u_3 \cdot 0 - u_1(-v_2),\ u_1 v_3 - u_2 \cdot 0) = (-u_2v_2 - u_3v_3,\ u_1v_2,\ u_1v_3).$$
On the other hand $(\mathbf{u} \cdot \mathbf{i})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{i} = u_1\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{i} = (u_1v_1 - \mathbf{u} \cdot \mathbf{v},\ u_1v_2,\ u_1v_3) = (-u_2v_2 - u_3v_3,\ u_1v_2,\ u_1v_3)$, as required.

The cases $\mathbf{w} = \mathbf{j}$ and $\mathbf{w} = \mathbf{k}$ are similar (cyclically permuting the indices).

For general $\mathbf{w} = w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k}$, use linearity of the cross product in each factor and linearity of the dot product:
$$\mathbf{u} \times (\mathbf{v} \times \mathbf{w}) = w_1\big(\mathbf{u} \times (\mathbf{v} \times \mathbf{i})\big) + w_2\big(\mathbf{u} \times (\mathbf{v} \times \mathbf{j})\big) + w_3\big(\mathbf{u} \times (\mathbf{v} \times \mathbf{k})\big)$$
$$= w_1\big((\mathbf{u} \cdot \mathbf{i})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{i}\big) + w_2\big((\mathbf{u} \cdot \mathbf{j})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{j}\big) + w_3\big((\mathbf{u} \cdot \mathbf{k})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{k}\big)$$
$$= \big(w_1(\mathbf{u} \cdot \mathbf{i}) + w_2(\mathbf{u} \cdot \mathbf{j}) + w_3(\mathbf{u} \cdot \mathbf{k})\big)\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})(w_1\mathbf{i} + w_2\mathbf{j} + w_3\mathbf{k})$$
$$= (\mathbf{u} \cdot \mathbf{w})\mathbf{v} - (\mathbf{u} \cdot \mathbf{v})\mathbf{w}.$$
