---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 2
question_label: "02"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 4-5)"
rubric_files: []
has_diagram: false
---

## Problem

Jika kita mempunyai SPL homogen $Ax = 0$, maka penentuan solusi bisa dilakukan dengan hanya mereduksi matriks koefisien $A$ dengan OBE (tidak harus matriks augmentednya)

## Hint

Write the augmented matrix of a homogeneous system and see what row operations can do to its last column.

## Solution

**Benar** (true). The augmented matrix of $Ax = 0$ is $[A \mid 0]$. An elementary row operation acts on the coefficient part exactly as it acts on $A$, while the right-hand column stays zero: a multiple of a zero column is zero, and adding a zero entry to a zero entry gives zero. Hence

$$\operatorname{RREF}([A \mid 0]) = [\operatorname{RREF}(A) \mid 0],$$

so the solution set obtained from $A$ alone is the same as the one obtained from the augmented matrix. For a homogeneous system the augmented column carries no information.
