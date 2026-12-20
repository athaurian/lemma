---
id: "alin-npc-lk-01-q08"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 8
question_label: "C2"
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

Sistem persamaan linear dengan 4 persamaan dan 3 *unknown* tidak mungkin konsisten dengan tepat satu solusi.

## Hint

A counterexample is enough. Add a redundant equation that is satisfied by an already unique solution.

## Solution

**SALAH.** Such a system can be consistent with exactly one solution. For example

$$\begin{cases} x = 1 \\ y = 1 \\ z = 1 \\ x + y + z = 3 \end{cases}$$

has four equations and three unknowns, and $(1, 1, 1)$ is its unique solution: the first three equations fix every unknown and the fourth is satisfied automatically.

What is true is that a system with more equations than unknowns can only have a unique solution when the coefficient matrix has rank equal to the number of unknowns and the system is consistent. Extra equations must then be redundant, not contradictory.
