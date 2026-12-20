---
id: "alin-quiz-fun-04-undated-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 10
question_label: "10"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 15)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 15)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The official discussion only cites the definition and gives no counterexample. The example in the solution is added and checked with SymPy."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

Jika $A$ memiliki inverse, maka $A$ dapat didiagonalkan.

## Hint

Look for a $2 \times 2$ matrix with $\det \neq 0$ but a one-dimensional eigenspace.

## Solution

**Salah** (false). Invertibility does not imply diagonalizability. The matrix

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$$

is invertible with $\det A = 1$, but its only eigenvalue is $1$ and the eigenspace is one-dimensional, so it is not diagonalizable (checked with SymPy).

The converse also fails: $\operatorname{diag}(1,0)$ is diagonalizable and not invertible. The definition only asks for an invertible $P$ such that $P^{-1}AP$ is diagonal.

## Rubric Notes

Official answer (verbatim): Salah.

Official reason (verbatim, math in KaTeX): Definisi 7.2: diagonalisasi. Matriks persegi $A$ dapat didiagonalkan jika terdapat matriks yang mempunyai inverse sedemikian hingga $P^{-1}AP = D$ adalah matriks diagonal.
