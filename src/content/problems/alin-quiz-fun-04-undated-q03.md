---
id: "alin-quiz-fun-04-undated-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Fun Quiz 4 Aljabar Linier"
paper_slug: "alin-quiz-fun-04"
question_number: 3
question_label: "3"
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
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 6-7)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/4. Pembahasan Fun Quiz 4.pdf (pp. 6-7)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The statement is repeated on pages 6 and 7, with the argument on page 7."
  - "The cover prints 31 Mei 2021 but no academic year or term. Both are Unknown."
---

## Problem

Jika $AP = PD$ untuk matriks diagonal $D$, maka $A$ dapat didiagonalkan

## Hint

The definition of diagonalizability requires an invertible $P$. Does the hypothesis give you one?

## Solution

**Salah** (false). If $P$ is invertible, then $AP = PD$ implies $A = PDP^{-1}$, so $A$ is diagonalizable. The hypothesis, however, never says that $P$ is invertible.

Take $P = 0$, the zero matrix, and any diagonal $D$. Then $AP = 0 = PD$ for every matrix $A$, including

$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix},$$

which is not diagonalizable: its only eigenvalue is $1$, with algebraic multiplicity $2$ but a one-dimensional eigenspace (checked with SymPy).

$A$ itself need not be invertible, and that is not the obstruction: $\operatorname{diag}(1,0)$ is singular and diagonalizable. The missing hypothesis is the invertibility of $P$.

## Rubric Notes

Official answer (verbatim): Salah.

Official reason (verbatim, math in KaTeX): Kesalahan 1: $A$ tidak disebutkan invertible. Kesalahan 2: $P$ tidak disebutkan invertible. Jika $A$ tidak memiliki inverse persamaan $AP = PD$ dapat terpenuhi ketika $P$ adalah matriks nol dan $A$ matriks yang tidak terdiagonalisasi.

[Verification Note: SymPy confirms that $\operatorname{diag}(1,0)$ is diagonalizable and singular, so invertibility of $A$ is not required. The decisive missing hypothesis is the invertibility of $P$.]
