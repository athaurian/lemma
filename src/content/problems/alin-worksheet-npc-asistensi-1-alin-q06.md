---
id: "alin-worksheet-npc-asistensi-1-alin-q06"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi-1 Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-1-alin"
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
    text: 'Elemen tidak nol pertama pada baris adalah 1, dan disebut 1-utama'
  - key: "2"
    text: '1-utama baris berikutnya lebih ke kanan (di bawah 1-utama) nol semua'
  - key: "3"
    text: 'Baris nol ada di bagian bawah Matriks dalam bentuk eselon baris tereduksi jika memenuhi semua syarat eselon baris dan juga memenuhi'
  - key: "4"
    text: 'Elemen di atas 1-utama adalah 1 semua'
correct_choice: "4"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi-1 Alin.pptx (slide 9)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Statement (3) is garbled in the source: it mixes the row echelon condition (zero rows at the bottom) with the start of the reduced row echelon definition. It is kept verbatim."
---

## Problem

Berikut syarat matriks dikatakan dalam bentuk Eselon Baris (EB), kecuali...

(1) Elemen tidak nol pertama pada baris adalah 1, dan disebut 1-utama

(2) 1-utama baris berikutnya lebih ke kanan (di bawah 1-utama) nol semua

(3) Baris nol ada di bagian bawah Matriks dalam bentuk eselon baris tereduksi jika memenuhi semua syarat eselon baris dan juga memenuhi

(4) Elemen di atas 1-utama adalah 1 semua

## Hint

Write down the three conditions that define row echelon form. Then check which statement describes reduced row echelon form instead.

## Solution

The answer is **(4)**, "Elemen di atas 1-utama adalah 1 semua".

A matrix is in row echelon form (EB) when:

1. The first nonzero entry of each row is $1$, the leading 1.
2. Each leading 1 is to the right of the leading 1 of the row above it.
3. Zero rows, if any, are at the bottom.

Statement (4) is not part of EB. In EB an entry above a leading 1 can be any number, including $1$. Requiring zeros above every leading 1 is the extra condition of reduced row echelon form (EBT), not of EB. For example

$$\begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$$

is in EB, and the entry $2$ above the second leading 1 is not zero.

Statements (1) to (3) are the EB conditions. Statement (3) is written confusingly in the source, but its first clause, zero rows at the bottom, is a genuine EB condition.
