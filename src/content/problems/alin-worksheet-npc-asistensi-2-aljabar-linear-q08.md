---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 8
question_label: "Slide 16"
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
correct_choice: "True"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False slide. The next slide answers True: fewer equations than unknowns leaves the system inconsistent or with infinitely many solutions."
---

## Problem

SPL under determined tidak mungkin memiliki tepat 1 solusi (T/F)

## Hint

Under determined means fewer equations than unknowns. Bound the rank by the number of equations.

## Solution

An under determined system has fewer equations than unknowns, $m < n$. The rank of the coefficient matrix satisfies $\operatorname{rank}(A) \le m < n$.

If the system is consistent, at least one variable is free, hence there are infinitely many solutions. If it is inconsistent, there is no solution. In neither case is there exactly one solution, so the statement is **True**.