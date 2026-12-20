---
id: "alin-quiz-fun-04-undated-q06"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 6
question_label: "6"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 11)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 11)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints R7 as plain text, without a superscript. It is transcribed as printed in the statement and written as $\\mathbb{R}^7$ in the solution."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

$A$ berordo 7x7 dan dapat didiagonalkan, maka terdapat basis dari R7 yang terdiri atas vektor-vektor eigen dari $A$

## Hint

A diagonalization $P^{-1}AP = D$ gives you seven eigenvectors. Why are they linearly independent?

## Solution

**Benar** (true). Since $A$ is diagonalizable, an invertible $P$ satisfies $P^{-1}AP = D$ with $D$ diagonal. The columns of $P$ are eigenvectors of $A$: from $AP = PD$, column $j$ satisfies $Ap_j = \lambda_j p_j$, where $\lambda_j$ is the corresponding diagonal entry of $D$.

Because $P$ is invertible, its seven columns are linearly independent, so they form a basis of $\mathbb{R}^7$ consisting of eigenvectors of $A$.

## Rubric Notes

Official answer (verbatim): Benar.

Official reason (verbatim, math in KaTeX): $A$ berordo 7x7 dan dapat didiagonalkan jika terdapat $P$ ($P$ invertible) sedemikian hingga $P^{-1}AP = D$, $P$ invertible maka $P$ pasti merupakan matriks 7x7. $P$ terbentuk dari 7 vektor-vektor eigen dari $A$ yang membentuk basis.
