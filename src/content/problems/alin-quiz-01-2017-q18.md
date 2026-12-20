---
id: "alin-quiz-01-2017-q18"
course: "alin"
academic_year: "2017/2018"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 1 Aljabar Linier (Kelas B)"
paper_slug: "alin-quiz-01-2017-kelas-b"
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
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2017／2018 Ganjil/Contoh Solusi KUIS 1_Kelas B.pdf (p. 1-2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the statement was recovered from the paired solution PDF, which restates it. No separate problem sheet exists in the archive."
  - "Academic year and term are printed on the page (Gasal 2017/2018, Kamis 12 Oktober 2017)."
---

## Problem

Jawablah dengan Benar/Salah pernyataan di bawah ini, serta berikan alasannya!

2. [3] $\{1, -1 + x, 1 + x + x^2\}$ adalah basis dari $P_2$.

## Hint

Three vectors in a 3-dimensional space form a basis exactly when they are linearly independent. Express them in the monomial basis and test the coefficient matrix.

## Solution

The statement is **Benar** (true). Write the vectors in the monomial basis $\{1, x, x^2\}$:

$$1 = (1,0,0), \quad -1+x = (-1,1,0), \quad 1+x+x^2 = (1,1,1).$$

The coefficient matrix with these as columns is

$$\begin{bmatrix} 1 & -1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix},$$

whose determinant is $1 \neq 0$. The three vectors are therefore linearly independent. Since $\dim P_2 = 3$, three independent vectors in $P_2$ form a basis.

## Rubric Notes

Official answer (verbatim from the rubric): Benar.

Official reason (verbatim, math in KaTeX):

> Himpunan tersebut memenuhi syarat basis, yaitu:
> 1. Bebas linier, karena tidak ada vektor dalam himpunan tersebut yang didapatkan dari kombinasi linier vektor lainnya di himpunan tersebut.
> 2. Dimensi $P_2$ adalah 3, maka basisnya harus terdiri atas 3 vektor yang bebas linier. Diketahui himpunan di atas terdiri atas 3 vektor yang bebas linier, maka himpunan tersebut membentuk basis dari $P_2$.

Point weight printed in the source: [3]. Re-checked with SymPy: the coefficient matrix has determinant 1.
