---
id: "alin-npc-lk-01-q13"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 1 - Sistem Persamaan Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-01"
question_number: 13
question_label: "C7"
points: 4
language: "id"
topics:
  - "matrix-algebra"
  - "linear-systems"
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
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/LK/LK1/LK01_SPL_Februari2026.pdf (p. 4)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/LK01_Kunci.pdf (p. 7)"
has_diagram: false
audit_notes:
  - "The rubric calls its counterexample 'SPL tidak konsisten', yet it gives a solution for each of the two systems. Both are consistent, they are not equivalent, so the note is kept verbatim and flagged."
---

## Problem

Nyatakan Benar/Salah pernyataan berikut ini kemudian berikan alasan/penjelasan.

Dua matriks koefisien ekuivalen baris, maka sistem-sistem persamaan linear yang disajikannya ekuivalen atau mempunyai solusi yang sama.

## Hint

Row equivalence of coefficient matrices says nothing about the right-hand sides. Try two systems with the same coefficient matrix but different constants.

## Solution

**SALAH.** Row equivalence of the coefficient matrices does not make the systems equivalent, because the right-hand sides need not be transformed together.

Counterexample:

SPL 1:
$$\begin{cases} a + b = 2 \\ 2a + b = 3 \end{cases} \qquad \text{solution } (a, b) = (1, 1)$$

SPL 2:
$$\begin{cases} 2a + 2b = 3 \\ 2a + b = 5 \end{cases} \qquad \text{solution } (a, b) = \left(\tfrac{7}{2}, -2\right)$$

The coefficient matrices $\begin{pmatrix} 1 & 1 \\ 2 & 1 \end{pmatrix}$ and $\begin{pmatrix} 2 & 2 \\ 2 & 1 \end{pmatrix}$ are row equivalent, the first row of the second matrix is twice the first row of the first and the second rows coincide, yet the solution sets $\{(1,1)\}$ and $\{(\tfrac{7}{2},-2)\}$ differ.

The correct statement uses the augmented matrices: if two augmented matrices are row equivalent, then the systems are equivalent.

## Rubric Notes

Kalimat yang benar: Dua matriks augmented ekuivalen baris, maka sistem-sistem persamaan linear yang disajikannya ekuivalen atau mempunyai solusi yang sama.

Berikut ini counter example: dua matriks koefisien ekuivalen baris tetapi SPL tidak konsisten:

SPL 1:
$a + b = 2$
$2a + b = 3$

SPL2:
$2a + 2b = 3$
$2a + b = 5$

Matriks koefiennya ekuivalen baris. SPL 1 mempunyai solusi $a = b = 1$.

SPL 2 mempunyai solusi $a = 7/2$, $b = -2$

[Verification Note: Both systems are consistent, with solution sets $\{(1,1)\}$ and $\{(7/2,-2)\}$ (checked with SymPy). The rubric's phrase "SPL tidak konsisten" should read "SPL tidak ekuivalen".]

Penilaian: 5 Jika alasan dan jawaban benar, 3 Jika alasan dan jawaban kurang tepat, 1 Jika alasan dan jawaban salah.
