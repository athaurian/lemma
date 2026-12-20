---
id: "alin-quiz-02-2017-q05"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-02-2017-kelas-ac"
question_number: 5
question_label: "II.2"
points: 3
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas A_C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
  - "The rubric verdict depends on the convention P^n = polynomials of degree at most n (dimension n+1). Under P_n = polynomials of degree less than n both spaces would have dimension 9 and be isomorphic."
---

## Problem

2. [3] $\mathbb{R}^9$ dan $P^9$ adalah dua ruang vektor yang saling isomorfis.

## Hint

Two finite-dimensional vector spaces over the same field are isomorphic exactly when their dimensions agree. Compute the dimension of each space.

## Solution

The statement is **Salah** (false). $\dim(\mathbb{R}^9) = 9$. The space $P^9$ of polynomials of degree at most 9 has the basis $1, x, x^2, \dots, x^9$, which has 10 elements, so $\dim(P^9) = 10$. An isomorphism maps a basis to a basis, which preserves dimension. Since $9 \neq 10$, the two spaces are not isomorphic.

## Rubric Notes

Official answer (verbatim from the rubric): Salah.

Official reason (verbatim, math in KaTeX): Dimensi $\mathbb{R}^9$ dan $P^9$ berbeda, sehingga kedua ruang vektor tersebut tidak isomorfis.

Point weight printed in the source: [3].
