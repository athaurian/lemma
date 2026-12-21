---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q191"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 3.3 (Orthogonality)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es33"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 196 / book p. -10)"
rubric_files: []
has_diagram: false
---

## Problem

39. Show that the work performed by a constant force (not necessarily in the direction of motion) can be expressed as

$$W = \pm\|\overrightarrow{PQ}\|\,\|\operatorname{proj}_{\overrightarrow{PQ}}\mathbf{F}\|$$

and explain when the $+$ sign should be used and when the $-$ sign should be used.

## Hint

Write $W = \mathbf{F}\cdot\overrightarrow{PQ}$ and relate the dot product to the projection of $\mathbf{F}$ on the displacement.

## Solution

Let $\mathbf{d} = \overrightarrow{PQ}$ and $\mathbf{u} = \mathbf{d}/\|\mathbf{d}\|$ the unit vector in the direction of motion. Then

$$W = \mathbf{F}\cdot\mathbf{d} = \|\mathbf{d}\|(\mathbf{F}\cdot\mathbf{u}).$$

Since $\operatorname{proj}_{\mathbf{d}}\mathbf{F} = (\mathbf{F}\cdot\mathbf{u})\mathbf{u}$, we have $\|\operatorname{proj}_{\mathbf{d}}\mathbf{F}\| = |\mathbf{F}\cdot\mathbf{u}|$. Therefore

$$W = \|\mathbf{d}\|(\mathbf{F}\cdot\mathbf{u}) = \pm\|\mathbf{d}\|\,\|\operatorname{proj}_{\mathbf{d}}\mathbf{F}\|.$$

The $+$ sign is used when $\mathbf{F}\cdot\mathbf{u} \geq 0$, that is, when the force makes an acute angle (at most $90^\circ$) with the displacement, so the work is nonnegative. The $-$ sign is used when the force makes an obtuse angle with the displacement, so the force opposes the motion and the work is negative.
