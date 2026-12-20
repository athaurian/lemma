---
id: "alin-worksheet-npc-asistensi-1-12-feb-2025-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear (12 Feb 2025)"
paper_slug: "alin-worksheet-npc-asistensi-1-12-feb-2025"
question_number: 6
question_label: "Slide 9"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "Elemen tidak nol pertama pada baris adalah 1, dan disebut 1-utama"
  - key: "2"
    text: "1-utama baris berikutnya lebih ke kanan (di bawah 1-utama) nol semua"
  - key: "3"
    text: "Baris nol ada di bagian bawah Matriks dalam bentuk eselon baris tereduksi jika memenuhi semua syarat eselon baris dan juga memenuhi"
  - key: "4"
    text: "Elemen di atas 1-utama adalah 1 semua"
correct_choice: "4"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi-1 (12 Feb 2025).pdf (p. 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Option (3) is printed as one run-on sentence on the slide, merging the zero-row condition with the definition of reduced row echelon form. It is kept verbatim."
---

## Problem

Berikut syarat matriks dikatakan dalam bentuk Eselon Baris (EB), kecuali...

(1) Elemen tidak nol pertama pada baris adalah 1, dan disebut 1-utama

(2) 1-utama baris berikutnya lebih ke kanan (di bawah 1-utama) nol semua

(3) Baris nol ada di bagian bawah Matriks dalam bentuk eselon baris tereduksi jika memenuhi semua syarat eselon baris dan juga memenuhi

(4) Elemen di atas 1-utama adalah 1 semua

## Hint

The question asks for the condition that a matrix in row echelon form does **not** need to satisfy. Compare the requirements of EB with the extra requirement of EBT.

## Solution

The answer is **(4)**.

A matrix is in row echelon form (EB) when:

1. The first nonzero entry of each row is $1$ (the leading 1).
2. Each leading 1 is to the right of the leading 1 of the row above it.
3. All zero rows are at the bottom.

Condition (4), that every entry above a leading 1 is $1$, is not required. Entries above a leading 1 may be any number in EB. Requiring them to be $0$ gives the stronger reduced row echelon form (EBT), where they are zero, not one.

Conditions (1) and (2) are exactly the EB requirements, and (3) restates the zero-row condition (with a remark about EBT appended on the slide).
