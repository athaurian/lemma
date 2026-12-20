---
id: "alin-quiz-npc-1-fun-quiz-aljabar-matriks-q07"
course: "alin"
academic_year: "2020/2021"
term: "Even"
assessment_type: "quiz"
assessment_title: "Fun Quiz 1 Aljabar Matriks"
paper_slug: "alin-quiz-npc-1-fun-quiz-aljabar-matriks"
question_number: 7
question_label: "7"
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "mcq"
choices:
  - key: "A"
    text: '$A^{-1}$ memiliki invers dan $(A^{-1})^{-1} = A$'
  - key: "B"
    text: '$A^n$ memiliki invers dan $(A^n)^{-1} = (A^{-1})^n$'
  - key: "C"
    text: '$kA$ memiliki invers untuk setiap skalar $k$ tidak nol berlaku: $(kA)^{-1} = k(A^{-1})$'
  - key: "D"
    text: '$A^T$ memiliki invers dan $(A^T)^{-1} = (A^{-1})^T$'
correct_choice: "C"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/FUN quiz/1. Fun Quiz Aljabar Matriks.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Slide deck exported from Google Slides. Each problem slide is followed by its official solution slide."
  - "Academic year and term are inferred from the date printed on the cover (07 Maret 2021), in the Even semester of 2020/2021. The paper does not print them explicitly."
  - "The counterexample on the slide is handwritten. The matrices in the solution were recomputed by direct multiplication."
---

## Problem

Diketahui A memiliki invers, berikut ini yang **bukan** sifat invers matriks adalah…

A. $A^{-1}$ memiliki invers dan $(A^{-1})^{-1} = A$

B. $A^n$ memiliki invers dan $(A^n)^{-1} = (A^{-1})^n$

C. $kA$ memiliki invers untuk setiap skalar $k$ tidak nol berlaku: $(kA)^{-1} = k(A^{-1})$

D. $A^T$ memiliki invers dan $(A^T)^{-1} = (A^{-1})^T$

## Hint

For a nonzero scalar, how does the inverse of $kA$ relate to $A^{-1}$? Test it with a simple matrix.

## Solution

Options A, B, and D are standard inverse identities:

- $(A^{-1})^{-1} = A$.
- $(A^n)^{-1} = (A^{-1})^n$ for every positive integer $n$.
- $(A^T)^{-1} = (A^{-1})^T$.

Option C is wrong. Since $(kA)\left(\frac{1}{k}A^{-1}\right) = I$,
$$(kA)^{-1} = \frac{1}{k}A^{-1},$$
not $kA^{-1}$. For a counterexample take $k = 2$ and
$$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad A^{-1} = \frac{1}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}.$$
Then $2A^{-1} = \frac{2}{3}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$, while
$$(2A)^{-1} = \frac{1}{2}A^{-1} = \frac{1}{6}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}.$$

## Rubric Notes

Official answer (verbatim): "Jawaban : C".
