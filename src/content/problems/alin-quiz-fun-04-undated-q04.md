---
id: "alin-quiz-fun-04-undated-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 4
question_label: "4"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 8)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The example matrices are embedded images on the page, read from a 150 dpi render."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Jika $D$ adalah hasil diagonalisasi dari $A$, maka $A$ dan $D$ mempunyai nilai-nilai eigen yang sama.

## Hint

$D = P^{-1}AP$ makes $A$ and $D$ similar. What is invariant under similarity?

## Solution

**Benar** (true). If $D$ is the result of diagonalizing $A$, then $D = P^{-1}AP$ for an invertible $P$, so $A$ and $D$ are similar. Similar matrices have the same characteristic polynomial:

$$\det(\lambda I - A) = \det\left(P(\lambda I - D)P^{-1}\right) = \det(\lambda I - D),$$

hence the same eigenvalues with the same algebraic multiplicities. For a diagonal $D$ those eigenvalues are exactly its diagonal entries.

For the source's example, $A = \begin{bmatrix} 2 & 1 \\ 8 & 4 \end{bmatrix}$ and $D = \begin{bmatrix} 6 & 0 \\ 0 & 0 \end{bmatrix}$ both have eigenvalues $6$ and $0$ (checked with SymPy).

## Rubric Notes

Official answer (verbatim): Benar.

Official reason (verbatim, math in KaTeX): Nilai-nilai pada diagonal utama $D$ merupakan nilai-nilai eigen dari $A$ dan tentunya nilai eigen dari matriks diagonal $D$ didapat dari nilai-nilai pada diagonal utamanya.
