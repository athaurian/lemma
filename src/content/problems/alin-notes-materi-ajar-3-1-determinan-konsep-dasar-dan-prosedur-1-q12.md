---
id: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 3.1 Determinan Konsep Dasar dan Prosedur"
paper_slug: "alin-notes-materi-ajar-3-1-determinan-konsep-dasar-dan-prosedur-1"
question_number: 12
question_label: "Latihan"
points: null
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 3_1 Determinan Konsep Dasar dan Prosedur-1.pdf (p. 42)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan

1. Sebutkan dua jenis kesalahan menghitung determinan dengan membuat 8 garis diagonal (Aturan Sarrus).
2. Berapa hasil kali elementer matriks 5x5? Jika dengan Aturan Sarrus, berapa hasil kali diagonalnya?

## Hint

Compare the number of products drawn by the diagonal picture with $n!$. Watch also the sign each drawn product gets.

## Solution

1. The diagonal picture shows only $8$ elementary products of a $4\times4$ matrix, while there should be $4!=24$, and the signs of some drawn products are wrong. For example the picture gives $a_{14}a_{21}a_{32}a_{43}$ a plus sign, but the column permutation $4,1,2,3$ has $3+0+0+0=3$ inversions, so it is odd and the product must be negative.

2. A $5\times5$ matrix has $5!=120$ elementary products, while the diagonal picture draws only $2\cdot5=10$ of them.

Hence Sarrus' rule can only be applied to $2\times2$ and $3\times3$ matrices.

