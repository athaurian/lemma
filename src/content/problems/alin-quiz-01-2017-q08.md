---
id: "alin-quiz-01-2017-q08"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas A dan C)"
paper_slug: "alin-quiz-01-2017-kelas-ac"
question_number: 8
question_label: "II.2"
points: 3
language: "id"
topics:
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas A_C.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

Jawablah dengan Benar/Salah pernyataan di bawah ini, serta berikan alasannya!

2. [3] $\{-1 + x, 1 + x + x^2\}$ adalah basis dari $P_2$.

## Hint

A basis of $P_2$ needs three vectors, because $\dim P_2 = 3$.

## Solution

The statement is **Salah** (false). The space $P_2$ of polynomials of degree at most 2 has dimension 3, while the given set contains only two vectors, so it cannot span $P_2$. The two vectors are in fact linearly independent: from

$$a(-1+x) + b(1+x+x^2) = (-a+b) + (a+b)x + bx^2 = 0$$

we get $b = 0$, then $a = 0$. Independence alone is not enough to be a basis.

## Rubric Notes

Official answer (verbatim from the rubric): Salah.

Official reason (verbatim, math in KaTeX): $P_2$ adalah polynomial berderajat maksimal dua, memiliki dimensi 3. Oleh karena itu, basis $P_2$ harus terdiri atas 3 vektor yang bebas linier.

Point weight printed in the source: [3].
