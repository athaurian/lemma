---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q87"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q87.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 470 / book p. 456)"
rubric_files: []
has_diagram: false
---

## Problem

21. Consider the basis $S = \{v_1, v_2, v_3\}$ for $\mathbb{R}^3$, where $v_1 = (1, 1, 1)$, $v_2 = (1, 1, 0)$, and $v_3 = (1, 0, 0)$, and let $T : \mathbb{R}^3 \to \mathbb{R}^3$ be the linear operator for which
$$T(v_1) = (2, -1, 4), \quad T(v_2) = (3, 0, 1), \quad T(v_3) = (-1, 5, 1)$$
Find a formula for $T(x_1, x_2, x_3)$, and use that formula to find $T(2, 4, -1)$.

## Hint

This basis is easy to invert: $(x_1, x_2, x_3) = x_3 v_1 + (x_2 - x_3) v_2 + (x_1 - x_2) v_3$.

## Solution

Since
$$(x_1, x_2, x_3) = x_3(1,1,1) + (x_2 - x_3)(1,1,0) + (x_1 - x_2)(1,0,0),$$
linearity gives
$$T(x_1, x_2, x_3) = x_3(2,-1,4) + (x_2 - x_3)(3,0,1) + (x_1 - x_2)(-1,5,1) = (-x_1 + 4x_2 - x_3, 5x_1 - 5x_2 - x_3, x_1 + 3x_3).$$
As a check, $T(v_1) = (2,-1,4)$, $T(v_2) = (3,0,1)$ and $T(v_3) = (-1,5,1)$. Finally,
$$T(2, 4, -1) = (15, -9, -1).$$
