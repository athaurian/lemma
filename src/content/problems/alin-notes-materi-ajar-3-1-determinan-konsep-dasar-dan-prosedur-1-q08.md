---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 31)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

Tentukan berikut ini hasil kali elementer atau bukan

1. $a_{11}a_{23}a_{31}$
2. $a_{12}a_{23}$
3. $a_{12}a_{23}a_{31}a_{33}$
4. $a_{12}a_{23}a_{31}$

## Hint

An elementary product of an $n\times n$ matrix is a product of $n$ entries, one from each row and one from each column. Check the entry count and the row and column indices.

## Solution

1. $a_{11}a_{23}a_{31}$: **BUKAN**. It has three entries, but $a_{11}$ and $a_{31}$ both come from column 1.
2. $a_{12}a_{23}$: **BUKAN**. It has only two entries for a $3\times3$ matrix, and it uses neither row 3 nor column 1.
3. $a_{12}a_{23}a_{31}a_{33}$: **BUKAN**. It has four entries for a $3\times3$ matrix, $a_{31}$ and $a_{33}$ share row 3, and $a_{23}$ and $a_{33}$ share column 3.
4. $a_{12}a_{23}a_{31}$: **YA**. $a_{12}$ is in row 1 and column 2, $a_{23}$ in row 2 and column 3, $a_{31}$ in row 3 and column 1, so one entry comes from each row and each column.

