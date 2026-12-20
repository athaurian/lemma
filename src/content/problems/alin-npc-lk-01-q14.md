---
id: "alin-npc-lk-01-q14"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 14
question_label: "C8"
points: 4
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 4)"
rubric_files: []
has_diagram: false
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

SPL homogen yang *under-determined* dapat memiliki solusi trivial saja.

## Hint

Count the free variables of a homogeneous system with more unknowns than equations.

## Solution

**SALAH.** For a homogeneous system $A\boldsymbol{x} = \boldsymbol{0}$ with $m$ equations and $n$ unknowns where $m < n$, the rank satisfies $r = \operatorname{rank}(A) \le m < n$. Hence there are $n - r > 0$ free variables, so nontrivial solutions always exist and the solution set can never consist of the trivial solution alone.

For example $x + y + z = 0$ has one equation and three unknowns, and $(1, -1, 0)$ is a nontrivial solution.
