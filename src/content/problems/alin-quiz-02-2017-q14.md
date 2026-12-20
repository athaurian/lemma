---
id: "alin-quiz-02-2017-q14"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-02-2017-kelas-b"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 2_Kelas B.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Selasa 12 Desember 2017)."
  - "The rubric verdict depends on the convention P^n = polynomials of degree at most n (dimension n+1). Under P_n = polynomials of degree less than n both spaces would have dimension 20 and be isomorphic."
---

## Problem

2. [3] $M_{4x5}$ dan $P^{20}$ adalah dua ruang vektor yang saling isomorfis.

## Hint

Two finite-dimensional vector spaces over the same field are isomorphic exactly when their dimensions agree. Count a basis of each space.

## Solution

The statement is **Salah** (false). The space $M_{4 \times 5}$ of $4 \times 5$ matrices has the $20$ matrices $E_{ij}$ (one entry equal to 1, all others 0) as a basis, so $\dim(M_{4 \times 5}) = 20$. The space $P^{20}$ of polynomials of degree at most 20 has the basis $1, x, \dots, x^{20}$, with 21 elements, so $\dim(P^{20}) = 21$. An isomorphism preserves dimension, and $20 \neq 21$, so the two spaces are not isomorphic.

## Rubric Notes

Official answer (verbatim from the rubric): Salah.

Official reason (verbatim, math in KaTeX): Dimensi $M_{4x5}$ dan $P^{20}$ berbeda, sehingga kedua ruang vektor tersebut tidak isomorfis.

Point weight printed in the source: [3].
