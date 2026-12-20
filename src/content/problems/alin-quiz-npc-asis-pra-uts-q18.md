---
id: "alin-quiz-npc-asis-pra-uts-q18"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 18
question_label: "15"
language: "id"
topics:
  - "determinants"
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
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 19-22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
  - "The answer is settled on the last slide of the discussion (p. 22), after pages 19-21 pose the question and build a counterexample."
---

## Problem

Karena $AB$ belum tentu sama dengan $BA$, maka $\det(AB)$ belum tentu sama dengan $\det(BA)$

## Hint

Use multiplicativity of the determinant and remember that it is a number, so the order of the factors does not matter. Then ask when $AB$ and $BA$ even have the same size.

## Solution

Whenever $AB$ and $BA$ are both defined and square of the same order,

$$\det(AB) = \det(A)\det(B) = \det(B)\det(A) = \det(BA),$$

because the determinant is multiplicative and real numbers commute. So for square $A, B$ of the same order the two determinants are always equal, even when $AB \neq BA$.

The two determinants can differ only when the products have different sizes, that is $A$ is $m \times n$ and $B$ is $n \times m$ with $m \neq n$. The slide's example is

$$A = \begin{bmatrix} 1 & 1 \\ 2 & 4 \\ 3 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 6 & 1 \end{bmatrix},$$

for which $AB$ is $3 \times 3$ with $\det(AB) = 0$, while $BA$ is $2 \times 2$ with $\det(BA) = 6$. Since equality is not guaranteed in general, the statement "belum tentu sama" is **BENAR**, and the slide concludes the same, adding the exception for square matrices of equal order.

## Rubric Notes

Official answer (printed on the slides, p. 22): BENAR.
