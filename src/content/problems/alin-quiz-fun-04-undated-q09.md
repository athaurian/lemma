---
id: "alin-quiz-fun-04-undated-q09"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 9
question_label: "9"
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
correct_choice: "SALAH"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 14)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 14)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer drops the superscript of P^-1AP. The rendered page shows $P^{-1}AP$, which is what is transcribed."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Diagonalisasi $P^{-1}AP = D$ adalah tunggal.

## Hint

Eigenvectors are defined up to a nonzero scalar, and their order in $P$ is free. Can you build a second pair $(P, D)$ from one you already have?

## Solution

**Salah** (false). The diagonalizing matrix is not unique. If $P$ works, then so does $P$ with any column multiplied by a nonzero scalar, since scaling an eigenvector by a nonzero constant gives another eigenvector. Columns may also be reordered, which permutes the diagonal entries of $D$. When an eigenvalue repeats, any basis of its eigenspace may be used.

For example, with $A = \operatorname{diag}(1,2)$, both $P = I$ and $P = \operatorname{diag}(2,3)$ satisfy

$$P^{-1}AP = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}.$$

## Rubric Notes

Official answer (verbatim): Salah.

Official reason (verbatim, math in KaTeX): Matriks $P$ disusun oleh n vektor-vektor eigen yang bebas linear dan banyaknya kombinasi linear dan banyakanya vektor-vektor eigen tersebut ada tak hingga banyak (tidak tunggal).
