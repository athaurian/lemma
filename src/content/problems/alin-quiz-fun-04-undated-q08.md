---
id: "alin-quiz-fun-04-undated-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 13)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 13)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Diketahui bahwa $A = QDQ^{-1}$ dengan $D$ matriks diagonal, maka $A$ dan $D$ mempunyai persamaan karakteristik yang sama.

## Hint

$A = QDQ^{-1}$ says $A$ and $D$ are similar. Compare $\det(\lambda I - A)$ with $\det(\lambda I - D)$.

## Solution

**Benar** (true). Since $A = QDQ^{-1}$, the matrices $A$ and $D$ are similar. Then

$$\det(\lambda I - A) = \det(\lambda I - QDQ^{-1}) = \det\left(Q(\lambda I - D)Q^{-1}\right) = \det(\lambda I - D),$$

because $\det Q \det Q^{-1} = 1$. The characteristic polynomials are equal. Therefore the characteristic equations are equal too.

## Rubric Notes

Official answer (verbatim): Benar.

Official reason (verbatim, math in KaTeX): Matriks dan hasil diagonalisasi mempunyai persamaan karakteristik yang sama karena nilai-nilai eigennya sama.
