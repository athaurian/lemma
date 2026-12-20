---
id: "alin-npc-lk-01-q09"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 9
question_label: "C3"
points: 4
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "BENAR"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

SPL yang *under-determined* pasti tidak memiliki solusi.

## Hint

Under-determined only means fewer equations than unknowns. Try one equation with two unknowns.

## Solution

**SALAH.** Under-determined means that there are fewer equations than unknowns. Such a system may be inconsistent, for example $x + y + z = 1$ together with $x + y + z = 2$, but it may also have solutions: $x + y = 1$ is a system with one equation and two unknowns, and all points $(1 - t, t)$ solve it.

If an under-determined system is consistent, it has at least one free variable and hence infinitely many solutions. The claim that it must have no solution is false.
