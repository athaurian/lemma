---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q07"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 7
question_label: "Slide 11"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 11)"
rubric_files: []
has_diagram: false
---

## Problem

Sistem persamaan linear dengan 5 persamaan dan 2 unknown tidak mungkin konsisten dengan tepat satu solusi.

## Hint

More equations than unknowns makes a system over-determined, but extra equations may be redundant. Try to build a small example with extra equations that are all satisfied by one point.

## Solution

Salah (False). The statement is refuted by a counterexample. Consider

$$\begin{aligned} x + y &= 3 \\ x - y &= 1 \\ 2x + 2y &= 6 \\ x + 2y &= 4 \\ x - 2y &= 0 \end{aligned}$$

The first two equations give $x = 2$, $y = 1$. Substituting into the rest: $2(2) + 2(1) = 6$, $2 + 2 = 4$, and $2 - 2 = 0$, so all five equations hold. Hence the system is consistent with the unique solution $x = 2$, $y = 1$.

With more equations than unknowns, all three outcomes are still possible: an inconsistent system, a unique solution when the extra equations are redundant, or infinitely many solutions when the rank is smaller than the number of unknowns.
