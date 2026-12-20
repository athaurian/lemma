---
id: 'alin-quiz-03-undated-q97'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 97
question_label: 'B.3'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 10)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3*).'
---

## Problem

Diberikan matriks $A$ yang mempunyai inverse dan salah satu nilai eigennya yaitu $-2$. Tentukan nilai eigen dari $A^T$, $A^{-1}$, $A^0$, $A^2$, $A^{12}$.

## Hint

Use $A^m x = lambda^m x$ and $A^{-1}x = lambda^{-1}x$.

## Solution

Let $Ax = -2x$ with $x \neq 0$. Then $A^T$ has eigenvalue $-2$, $A^{-1}x = -\tfrac{1}{2}x$, $A^0x = x$, $A^2x = (-2)^2x = 4x$ and $A^{12}x = (-2)^{12}x = 4096x$. Hence the eigenvalues are $-2$ for $A^T$, $-\tfrac{1}{2}$ for $A^{-1}$, $1$ for $A^0$, $4$ for $A^2$ and $(-2)^{12}$ for $A^{12}$.

## Rubric Notes

Official answer (verbatim table from the key): $A^T = -2$, $A^{-1} = \frac{1}{-2}$, $A^0 = 1$, $A^2 = (-2)^2$, $A^{12} = (-2)^{12}$.
