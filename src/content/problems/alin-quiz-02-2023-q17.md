---
id: "alin-quiz-02-2023-q17"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 17
question_label: "17"
points: 1
language: "id"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\det(A) = 1$ maka $A\, adj(A) = I$'
  - key: 'b'
    text: '$(A^T)^{-1} = (A^{-1})^T$'
  - key: 'c'
    text: '$(ABC)^{-1} = A^{-1}B^{-1}C^{-1}$'
  - key: 'd'
    text: '$AB = O$ dan $A$ mempunyai invers, maka $B$ tidak mempunyai invers'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

$A$, $B$, $C$ adalah matriks persegi berordo sama dan $k$ adalah skalar. Berikut ini yang BUKAN sifat aritmetika matriks adalah

a. $\det(A) = 1$ maka $A\, adj(A) = I$

b. $(A^T)^{-1} = (A^{-1})^T$

c. $(ABC)^{-1} = A^{-1}B^{-1}C^{-1}$

d. $AB = O$ dan $A$ mempunyai invers, maka $B$ tidak mempunyai invers

## Hint

Inverting a product reverses the order of the factors. Check option c against that rule.

## Solution

The inverse of a product reverses the order: $(ABC)^{-1} = C^{-1}B^{-1}A^{-1}$, not $A^{-1}B^{-1}C^{-1}$, so c is not a valid property.

The others are correct: $A\, adj(A) = \det(A) I = I$ when $\det(A) = 1$ (a); transposition and inversion commute (b); and if $AB = O$ with $A$ invertible, then $B = A^{-1}O = O$, which is not invertible (d).

## Rubric Notes

Moodle review: Question 17, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): $(ABC)^{-1} = A^{-1}B^{-1}C^{-1}$