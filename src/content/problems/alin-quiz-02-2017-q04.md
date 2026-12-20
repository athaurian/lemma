---
id: "alin-quiz-02-2017-q04"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 4
question_label: "II.1"
points: 3
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

1. [3] Transformasi linier dari $\mathbb{R}^8$ ke $\mathbb{R}^9$ adalah transformasi linier yang dapat disajikan sebagai perkalian matriks standar berordo 8x9 dengan vektor di $\mathbb{R}^8$.

## Hint

Count the basis vectors of the domain and the coordinates of each image. That fixes the shape of the standard matrix.

## Solution

The statement is **Salah** (false). The values of a linear map $T : \mathbb{R}^8 \to \mathbb{R}^9$ on the standard basis of $\mathbb{R}^8$ determine the map, so its standard matrix has one column per basis vector. Each image lies in $\mathbb{R}^9$, so each column has 9 entries. The standard matrix is $9 \times 8$, not $8 \times 9$. Multiplying it by an $8 \times 1$ vector produces the $9 \times 1$ vector $T(\mathbf{x})$ in $\mathbb{R}^9$, while an $8 \times 9$ matrix cannot be multiplied by a vector in $\mathbb{R}^8$ at all.

## Rubric Notes

Official answer (verbatim from the rubric): Salah.

Official reason (verbatim, math in KaTeX): Kolom-kolom matriks standar $T: \mathbb{R}^8 \to \mathbb{R}^9$ adalah transformasi basis standard $\mathbb{R}^8$ ke $\mathbb{R}^9$. Terdapat 8 buah vektor yang membentuk basis standar $\mathbb{R}^8$, sehingga terdapat 8 kolom pada matriks standar T. Masing-masing vektor pada basis standar $\mathbb{R}^8$ ditransformasikan ke $\mathbb{R}^9$, sehingga terdapat 9 baris pada matriks standar T. Dengan demikian, matriks standar T merupakan matriks berordo 9x8.

Point weight printed in the source: [3].
