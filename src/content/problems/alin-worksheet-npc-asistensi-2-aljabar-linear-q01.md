---
id: "alin-worksheet-npc-asistensi-2-aljabar-linear-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 2 Aljabar Linear"
paper_slug: "alin-asistensi-2-2025"
question_number: 1
question_label: "Slide 2"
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
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 2 Aljabar Linear.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "True/False quiz slide. The following definition slide marks True and sketches a zero matrix."
  - "No official rubric is provided. The answer is derived from the RREF definition."
---

## Problem

Matriks nol adalah matriks dalam bentuk eselon baris tereduksi.

## Hint

Check the RREF conditions against a matrix whose entries are all zero. Which rows are nonzero?

## Solution

A matrix is in reduced row echelon form (RREF) when every nonzero row begins with a leading 1, each leading 1 is the only nonzero entry in its column, and all zero rows lie below all nonzero rows.

In the zero matrix every row is a zero row, so there is no leading entry to check and the zero rows are trivially at the bottom. All conditions hold vacuously, hence the zero matrix is in RREF and the statement is **True**.