---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q67"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 33
question_label: "33"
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

33. Prove parts (a) and (b) of Theorem 3.2.1.

## Hint

Write $\lVert\mathbf{v}\rVert = \sqrt{v_1^2 + \cdots + v_n^2}$ and use properties of sums of squares.

## Solution

Let $\mathbf{v} = (v_1, \dots, v_n)$.

(a) Each $v_i^2 \ge 0$, so $\lVert\mathbf{v}\rVert = \sqrt{v_1^2 + \cdots + v_n^2} \ge 0$.

(b) If $\mathbf{v} = \mathbf{0}$, then all $v_i = 0$ and $\lVert\mathbf{v}\rVert = 0$. Conversely, if $\lVert\mathbf{v}\rVert = 0$, then $v_1^2 + \cdots + v_n^2 = 0$; a sum of nonnegative terms is zero only when every term is zero, so $v_i = 0$ for all $i$, that is, $\mathbf{v} = \mathbf{0}$.
