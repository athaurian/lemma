---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q69"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "vectors-in-plane-and-space"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 168 / book p. 154)"
rubric_files: []
references: []
has_diagram: false
---

## Problem

35. Prove parts (d) and (e) of Theorem 3.2.3.

## Hint

Part (d) follows from (c) and symmetry; part (e) is a componentwise regrouping.

## Solution

Let $\mathbf{u} = (u_1, \dots, u_n)$, $\mathbf{v} = (v_1, \dots, v_n)$, $\mathbf{w} = (w_1, \dots, w_n)$, and let $k$ be a scalar.

(d) $(\mathbf{u} - \mathbf{v})\cdot\mathbf{w} = \mathbf{w}\cdot(\mathbf{u} - \mathbf{v})$ [symmetry] $= \mathbf{w}\cdot\mathbf{u} - \mathbf{w}\cdot\mathbf{v}$ [part (c)] $= \mathbf{u}\cdot\mathbf{w} - \mathbf{v}\cdot\mathbf{w}$ [symmetry].

(e) $k(\mathbf{u}\cdot\mathbf{v}) = k\sum_i u_i v_i = \sum_i u_i (k v_i) = \mathbf{u}\cdot(k\mathbf{v})$.
