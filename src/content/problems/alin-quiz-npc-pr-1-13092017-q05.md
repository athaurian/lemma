---
id: "alin-quiz-npc-pr-1-13092017-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 1 Aljabar Linier (20 September 2017)"
paper_slug: "alin-quiz-npc-pr-1-13092017"
question_number: 5
question_label: "A.5"
points: 3
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Jika AB = BC maka dapat disimpulkan bahwa A = C.'
  - key: 'b'
    text: 'Perkalian matriks dengan matriks bersifat asosiatif.'
  - key: 'c'
    text: 'Perkalian matriks dengan matriks tidak selalu bersifat komutatif.'
  - key: 'd'
    text: 'Jika AB = AC maka belum tentu B = C.'
correct_choice: 'a'
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-pr-1-13092017-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 1_13092017.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. [3] Pernyataan yang tidak tepat tentang perkalian matriks adalah

a. Jika AB = BC maka dapat disimpulkan bahwa A = C.

b. Perkalian matriks dengan matriks bersifat asosiatif.

c. Perkalian matriks dengan matriks tidak selalu bersifat komutatif.

d. Jika AB = AC maka belum tentu B = C.

## Hint

Matrix multiplication has no cancellation law in general. Try to build small counterexamples with zero matrices.

## Solution

Statement a is the incorrect one. From $AB = BC$ one cannot conclude $A = C$: take
$A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$,
$B = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and
$C = \begin{bmatrix} 1 & 0 \\ 1 & 0 \end{bmatrix}$.
Then $AB = BC = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ but $A \neq C$.

The other statements are true:
- b: $(AB)C = A(BC)$, associativity of matrix multiplication.
- c: $AB \neq BA$ in general, for example $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$ gives $AB = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ while $BA = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$.
- d: $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$, $C = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ give $AB = AC = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ but $B \neq C$.