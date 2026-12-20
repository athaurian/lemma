---
id: "alin-quiz-02-2017-q13"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-02-2017-kelas-b"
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
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
---

## Problem

1. [3] Transformasi linier dari $\mathbb{R}^6$ ke $\mathbb{R}^7$ adalah transformasi linier yang dapat disajikan sebagai perkalian matriks standar berordo 7x6 dengan vektor di $\mathbb{R}^6$.

## Hint

The values of a linear map on the standard basis of the domain determine its standard matrix. Match the shape of the matrix to the dimensions of the domain and codomain.

## Solution

The statement is **Benar** (true). A linear map $T : \mathbb{R}^6 \to \mathbb{R}^7$ has a standard matrix with one column per basis vector of $\mathbb{R}^6$ and 7 entries per column, so it is $7 \times 6$. Multiplying it by a vector in $\mathbb{R}^6$ ($6 \times 1$) gives a vector in $\mathbb{R}^7$ ($7 \times 1$).

## Rubric Notes

Official answer (verbatim from the rubric): Benar.

Official reason (verbatim, math in KaTeX): Kolom-kolom matriks standar $T: \mathbb{R}^6 \to \mathbb{R}^7$ adalah transformasi basis standard $\mathbb{R}^6$ ke $\mathbb{R}^7$. Terdapat 6 buah vektor yang membentuk basis standar $\mathbb{R}^6$, sehingga terdapat 6 kolom pada matriks standar T. Masing-masing vektor pada basis standar $\mathbb{R}^6$ ditransformasikan ke $\mathbb{R}^7$, sehingga terdapat 7 baris pada matriks standar T. Dengan demikian, matriks standar T berordo 7x6. Kemudian, matriks standar tersebut dikalikan dengan vektor di $\mathbb{R}^6$ untuk mendapatkan vektor di $\mathbb{R}^7$.

Point weight printed in the source: [3].
