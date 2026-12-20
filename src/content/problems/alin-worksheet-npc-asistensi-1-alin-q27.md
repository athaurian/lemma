---
id: "alin-worksheet-npc-asistensi-1-alin-q27"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
question_number: 27
question_label: "Slide 33"
points: null
language: "id"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 33)"
rubric_files: []
has_diagram: false
---

## Problem

Dalam menyelesaikan SPL homogen, kita cukup mereduksi matriks koefisiennya saja.

Select one:

True

False

## Hint

Look at the right-hand-side column of a homogeneous system and ask whether row operations can ever change it.

## Solution

True.

A homogeneous system has the form $Ax = 0$, so its augmented matrix is $[A\ 0]$. Elementary row operations never change the last column: it starts as zeros and stays zeros. Reducing $[A\ 0]$ is therefore the same as reducing $A$ and appending a zero column at the end:

$$\operatorname{EBT}([A\ 0]) = [\operatorname{EBT}(A)\ 0].$$

The system is always consistent, since $x = 0$ is a solution, and the free variables of $A$ determine the solution set. So the coefficient matrix $A$ alone is enough.
