---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q187"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.5 (Cross Product)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es35"
question_number: 42
question_label: "42"
language: "en"
topics:
  - "vectors-in-plane-and-space"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 195 / book p. 181)"
rubric_files: []
has_diagram: false
---

## Problem

42. Prove:

(a) Prove (b) of Theorem 3.5.2.

(b) Prove (c) of Theorem 3.5.2.

(c) Prove (d) of Theorem 3.5.2.

(d) Prove (e) of Theorem 3.5.2.

(e) Prove (f) of Theorem 3.5.2.

## Hint

Write $\mathbf{u} = (u_1, u_2, u_3)$, $\mathbf{v} = (v_1, v_2, v_3)$, $\mathbf{w} = (w_1, w_2, w_3)$ and use the determinant formula for the cross product.

## Solution

Recall $\mathbf{u}\times\mathbf{v} = (u_2v_3 - u_3v_2,\ u_3v_1 - u_1v_3,\ u_1v_2 - u_2v_1)$.

(a) Distributivity over the second factor: each component of $\mathbf{u}\times(\mathbf{v} + \mathbf{w})$ is of the form $u_i(v_j + w_j) - u_j(v_i + w_i) = (u_iv_j - u_jv_i) + (u_iw_j - u_jw_i)$, which is the corresponding component of $\mathbf{u}\times\mathbf{v} + \mathbf{u}\times\mathbf{w}$.

(b) Distributivity over the first factor follows from (a) and antisymmetry: $(\mathbf{u} + \mathbf{v})\times\mathbf{w} = -\mathbf{w}\times(\mathbf{u} + \mathbf{v}) = -\mathbf{w}\times\mathbf{u} - \mathbf{w}\times\mathbf{v} = \mathbf{u}\times\mathbf{w} + \mathbf{v}\times\mathbf{w}$.

(c) $k(\mathbf{u}\times\mathbf{v}) = (k(u_2v_3 - u_3v_2),\dots) = ((ku_2)v_3 - (ku_3)v_2,\dots) = (k\mathbf{u})\times\mathbf{v}$, and similarly $k(\mathbf{u}\times\mathbf{v}) = \mathbf{u}\times(k\mathbf{v})$.

(d) $\mathbf{u}\times\mathbf{0} = \mathbf{0}$ directly from the formula (every term contains a zero component), and $\mathbf{0}\times\mathbf{u} = -\mathbf{u}\times\mathbf{0} = \mathbf{0}$.

(e) $\mathbf{u}\times\mathbf{u} = (u_2u_3 - u_3u_2,\ u_3u_1 - u_1u_3,\ u_1u_2 - u_2u_1) = \mathbf{0}$.
