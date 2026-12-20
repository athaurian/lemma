---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 6
question_label: "Slide 12"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The next slide answers False with a handwritten counterexample."
  - "A square augmented matrix has one more equation than unknowns, so it is over determined. Over determined systems can still be consistent with a unique solution."
---

## Problem

Matriks augmented persegi tidak mungkin memiliki tepat 1 solusi (T/F)

## Hint

A square augmented matrix has more equations than unknowns. Try to build a small example with exactly one solution.

## Solution

The statement is **False**. A counterexample is the square augmented matrix

$$\left[\begin{array}{cc|c} 1 & 0 & 1 \\ 0 & 1 & 3 \\ 0 & 0 & 0 \end{array}\right]$$

which represents $x = 1$, $y = 3$ together with the redundant equation $0 = 0$. It is a $3 \times 3$ augmented matrix (three equations, two unknowns) with exactly one solution, $(x, y) = (1, 3)$.

In general an over determined system may be inconsistent, may have one solution, or may have infinitely many, so the claimed impossibility does not hold.