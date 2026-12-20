---
id: "alin-npc-lk-01-q12"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 12
question_label: "C6"
points: 4
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "Benar"
  - key: "SALAH"
    text: "Salah"
correct_choice: "SALAH"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK01_Kunci.pdf (p. 8)"
has_diagram: false
has_illegible: true
audit_notes:
  - "The printed rubric sentence for echelon condition (2) is cut off in the source PDF, so the transcription keeps the legible fragments and marks the gap."
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

Setiap matriks dalam bentuk eselon baris pasti berada dalam bentuk eselon baris tereduksi.

## Hint

Compare the two definitions. Reduction adds one requirement on top of echelon form.

## Solution

**SALAH.** Every matrix in reduced row echelon form is in row echelon form, but not conversely. Counterexample:

$$M = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}.$$

$M$ is in echelon form: each leading entry is $1$, the leading $1$ of the second row is to the right of the first one, and there is no zero row. It is not reduced, because the entry above the leading $1$ of the second row is $2 \neq 0$. One more operation, $R_1 \leftarrow R_1 - 2R_2$, gives $\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, which is reduced.

The correct implication is the reverse: a matrix in reduced row echelon form is always in row echelon form.

## Rubric Notes

Kalimat yang benar: Setiap matriks dalam bentuk eselon baris tereduksi pasti berada dalam bentuk eselon baris.

Syarat matriks dalam bentuk eselon baris:
(1) Elemen tidak nol pertama pada baris adalah 1, dan disebut 1-utama
(2) 1-utama baris berikutnya lebih ke kanan (di bawah 1-utama [ILLEGIBLE: LK01_Kunci.pdf, page 8 - the printed sentence is cut off here] nol semua
(3) Baris nol ada di bagian bawah

Matriks dalam bentuk eselon baris tereduksi jika memenuhi semua syarat eselon baris dan juga memenuhi
(4) setiap elemen di atas 1-utama nol semua.

Penilaian: 5 Jika alasan dan jawaban benar, 3 Jika alasan dan jawaban kurang tepat, 1 Jika alasan dan jawaban salah.
