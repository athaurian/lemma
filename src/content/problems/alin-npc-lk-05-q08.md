---
id: "alin-npc-lk-05-q08"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 8
question_label: "A8"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diketahui $S = \{v_{1}, v_{2}\}$ adalah basis dari $\mathbb{R}^{2}$ dengan $v_{1} = (0,1)$ dan $v_{2} = (-1,2)$. Kemudian, diberikan transformasi linear $T: \mathbb{R}^{2} \to \mathbb{R}^{3}$ yang memenuhi $T(v_{1}) = (5,0,2)$ dan $T(v_{2}) = (13,2,4)$.

a. Tentukanlah formula untuk $T(x_{1}, x_{2})$.

b. Hitunglah hasil tranformasi $T(-2, -3)$.

## Hint

Write $(x_{1}, x_{2})$ as a linear combination of $v_{1}$ and $v_{2}$, then apply $T$ and use linearity.

## Solution

**a.** Write $(x_{1}, x_{2}) = a v_{1} + b v_{2}$. Since
$$a(0,1) + b(-1,2) = (-b, a + 2b) = (x_{1}, x_{2}),$$
we get $b = -x_{1}$ and $a = x_{2} - 2b = x_{2} + 2x_{1}$. By linearity,
$$T(x_{1}, x_{2}) = a\,T(v_{1}) + b\,T(v_{2}) = (x_{2} + 2x_{1})(5,0,2) - x_{1}(13,2,4).$$
Hence
$$T(x_{1}, x_{2}) = (5x_{2} - 3x_{1},\, -2x_{1},\, 2x_{2}).$$

As a check: $T(0,1) = (5,0,2)$ and $T(-1,2) = (13,2,4)$, as required.

**b.**
$$T(-2,-3) = (5(-3) - 3(-2),\, -2(-2),\, 2(-3)) = (-9,\, 4,\, -6).$$
