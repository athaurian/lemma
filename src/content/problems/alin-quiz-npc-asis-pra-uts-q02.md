---
id: "alin-quiz-npc-asis-pra-uts-q02"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Asistensi Pra-UTS"
paper_slug: "alin-quiz-npc-asis-pra-uts"
question_number: 2
question_label: "2"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Inverse dari $A$, yaitu $A^{-1}$ adalah tunggal'
  - key: "b"
    text: '$B_{m \times n}$ mempunyai inverse maka $AB$ mempunyai inverse dan $(AB)^{-1} = A^{-1}B^{-1}$'
  - key: "c"
    text: 'Jika $k$ skalar tidak nol, maka $(kA)^{-1} = \frac{1}{k} A^{-1}$'
  - key: "d"
    text: '$(A^{-1})^{-1} = A$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/Asis Pra UTS.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Google Slides export. The problem slide prints the official answer."
  - "No academic year or term is printed in the deck. Both are recorded as Unknown."
  - "The options are embedded images with a text layer. The option b line is transcribed as displayed, without an assumed leading 'A dan'."
---

## Problem

2. Berikut merupakan sifat-sifat invers matriks, kecuali…

a. Inverse dari $A$, yaitu $A^{-1}$ adalah tunggal

b. $B_{m \times n}$ mempunyai inverse maka $AB$ mempunyai inverse dan $(AB)^{-1} = A^{-1}B^{-1}$

c. Jika $k$ skalar tidak nol, maka $(kA)^{-1} = \frac{1}{k} A^{-1}$

d. $(A^{-1})^{-1} = A$

## Hint

For a product, the inverse reverses the order of the factors. Test option b with two elementary matrices.

## Solution

Option b is the exception. The inverse of a product reverses the order:

$$(AB)^{-1} = B^{-1}A^{-1},$$

so the printed formula $(AB)^{-1} = A^{-1}B^{-1}$ fails as soon as $AB \neq BA$. Take $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$. Then $B^{-1}A^{-1} = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ 1 & 0 \end{bmatrix}$, while $A^{-1}B^{-1} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & -2 \end{bmatrix}$.

The other options are true: an inverse is unique, $(kA)^{-1} = \frac{1}{k}A^{-1}$ for $k \neq 0$, and $(A^{-1})^{-1} = A$.

## Rubric Notes

Official answer (printed on the slide): B.

Reason given in the source: $(AB)^{-1} = B^{-1}A^{-1}$.
