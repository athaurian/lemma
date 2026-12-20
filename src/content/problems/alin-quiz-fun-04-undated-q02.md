---
id: "alin-quiz-fun-04-undated-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 5)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (p. 5)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The counterexample matrices are embedded images on the page, read from a 150 dpi render."
  - "The cover prints 31 Mei 2021 but no academic year or term, so both are Unknown."
---

## Problem

$A$ didiagonalkan oleh $P$ menjadi matriks $D$, maka $D$ mempunyai inverse

## Hint

The diagonal entries of $D$ are the eigenvalues of $A$. What does an eigenvalue $0$ do to the determinant of $D$?

## Solution

**Salah** (false). If $P^{-1}AP = D$ with $D$ diagonal, then the diagonal entries of $D$ are the eigenvalues of $A$. A matrix with an eigenvalue $0$ is singular, so $D$ need not be invertible.

The source gives the counterexample

$$A = \begin{bmatrix} 2 & 1 \\ 8 & 4 \end{bmatrix}, \qquad P = \begin{bmatrix} \frac{1}{4} & -\frac{1}{2} \\ 1 & 1 \end{bmatrix}, \qquad D = \begin{bmatrix} 6 & 0 \\ 0 & 0 \end{bmatrix}.$$

Indeed $P^{-1}AP = D$ and $\det D = 0$ (checked with SymPy), while $P$ is invertible with $\det P = \frac{3}{4}$.

## Rubric Notes

Official answer (verbatim): Salah.

Official reason (verbatim, math in KaTeX): $D$ tidak selalu memiliki inverse. Jika $A$ tidak mempunyai inverse maka $D$ tidak mempunyai inverse. Perhatikan counterexample di samping, ingat bahwa jika suatu matriks memiliki nilai eigen nol maka dapat dipastikan matriks tersebut tidak punya inverse.
