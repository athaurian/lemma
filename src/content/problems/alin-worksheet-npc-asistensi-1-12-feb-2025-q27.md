---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q27"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 27
question_label: "Slide 33"
points: null
language: "mixed"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 33)"
rubric_files: []
has_diagram: false
---

## Problem

Dalam menyelesaikan SPL homogen, kita cukup mereduksi matriks koeﬁsiennya saja.

Select one: True / False

## Hint

Write the augmented matrix of a homogeneous system and watch its last column during row operations.

## Solution

True. A homogeneous system has the form $Ax = 0$, so its augmented matrix is $[A\ 0]$. Elementary row operations act on the rows as a whole, and a linear combination of zeros stays zero. The last column therefore remains zero throughout the reduction.

So $\operatorname{RREF}([A\ 0]) = [\operatorname{RREF}(A)\ 0]$, and everything about the solution set (pivots, free variables) is already visible from $\operatorname{RREF}(A)$. The system is always consistent, since $x = 0$ is a solution, and it has a unique solution exactly when $A$ has full column rank.
