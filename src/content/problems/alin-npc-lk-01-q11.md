---
id: "alin-npc-lk-01-q11"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 11
question_label: "C5"
points: 4
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 2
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK1.pdf (p. 6)"
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2024／2025 Genap/Solusi LK1.pdf (p. 7)"
has_diagram: false
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

Dalam menyelesaikan SPL $A\boldsymbol{x} = \boldsymbol{b}$, kita dapat mereduksi matriks koefisiennya saja.

## Hint

What happens to the right-hand side when a row operation is applied only to the coefficient matrix?

## Solution

**SALAH.** Row operations must be applied to the augmented matrix $[A \mid b]$, not to $A$ alone, since they also change the right-hand side.

Counterexample:

$$\begin{cases} x + y = 1 \\ x + y = 2 \end{cases}$$

The coefficient matrix is $\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$, whose reduced form is $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$. Reducing only $A$ would leave a single effective equation and would suggest that solutions exist. The augmented matrix tells the real story:

$$\left[\begin{array}{cc|c} 1 & 1 & 1 \\ 1 & 1 & 2 \end{array}\right] \to \left[\begin{array}{cc|c} 1 & 1 & 1 \\ 0 & 0 & 1 \end{array}\right],$$

so the system is inconsistent: the row $0 = 1$ comes from the right-hand side, which is lost when only $A$ is reduced.

In general, two systems with the same coefficient matrix but different right-hand sides have different solution sets, so the right-hand side must be carried along in every row operation.

## Rubric Notes

Dalam menyelesaikan SPL $A\boldsymbol{x} = \boldsymbol{b}$, kita tidak dapat hanya mereduksi matriks koefisien $A$ tanpa mempertimbangkan ruas kanan $b$. Metode eliminasi Gauss-Jordan yang sering digunakan untuk menyelesaikan SPL mengubah augmented matrix $[A \mid b]$, tidak hanya $A$. Dengan kata lain, operasi baris yang diterapkan pada $A$ juga harus diterapkan pada $b$, karena perubahan hanya pada $A$ dapat mengubah sistem menjadi sistem yang tidak ekuivalen.

Penilaian: 5 poin per soal jika jawaban dan penjelasannya benar, 1 poin jika jawabannya benar tetapi penjelasannya salah.
