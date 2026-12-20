---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 9
question_label: "Slide 13"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "true-false"
correct_choice: "False"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 13)"
rubric_files: []
has_diagram: false
---

## Problem

Matriks nol (matriks yang entrinya nol semua) adalah matriks yang tidak dalam bentuk eselon baris tereduksi karena tidak mempunyai satu-utama.

## Hint

Check each of the four EBT criteria against the zero matrix. A criterion about leading 1s is only triggered when there is a nonzero row.

## Solution

Salah (False). The zero matrix **is** in reduced row echelon form. Check the four criteria:

1. All zero rows are at the bottom: every row is zero, so this holds.
2. The leading entry of each nonzero row is to the right of the leading entry of the row above: there is no nonzero row, so this holds vacuously.
3. The leading entry of each nonzero row is $1$: again vacuous.
4. All entries above and below a leading 1 are zero: there is no leading 1, so this holds vacuously.

Having no leading 1 does not disqualify a matrix. The criteria are conditional on rows being nonzero, and the zero matrix satisfies all of them.
