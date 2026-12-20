---
id: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 2 Ruang Vektor dan Subruang"
paper_slug: "alin-quiz-npc-2-fun-quiz-ruang-vektor-dan-subruang"
question_number: 14
question_label: "14"
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/2. Fun Quiz Ruang Vektor dan Subruang.pdf (p. 21)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The matrix displays on p. 21 are embedded images, read from the rendered page."
  - "No academic year or term is printed. The deck is dated 29 Maret 2021, so both are recorded as Unknown."
---

## Problem

Himpunan semua matriks segitiga bawah yang berordo $3 \times 3$ merupakan subruang dari $M_{3 \times 3}$.

## Hint

Check that the zero matrix is lower triangular and that sums and scalar multiples of lower triangular matrices stay lower triangular.

## Solution

Let $W$ be the set of $3\times3$ lower triangular matrices, so $A \in W$ means $A_{ij} = 0$ for $i < j$. The zero matrix lies in $W$. If $A, B \in W$ and $k$ is a scalar, then for $i < j$

$$(A + B)_{ij} = A_{ij} + B_{ij} = 0, \qquad (kA)_{ij} = kA_{ij} = 0,$$

so $A + B \in W$ and $kA \in W$. For example,

$$\begin{pmatrix} a & 0 & 0 \\ b & c & 0 \\ d & e & f \end{pmatrix} + \begin{pmatrix} g & 0 & 0 \\ h & i & 0 \\ j & k & l \end{pmatrix} = \begin{pmatrix} a+g & 0 & 0 \\ b+h & c+i & 0 \\ d+j & k+e & f+l \end{pmatrix} \in W.$$

Hence $W$ is a subspace of $M_{3\times3}$ and the statement is BENAR.

## Rubric Notes

Official answer (p. 21): BENAR.
