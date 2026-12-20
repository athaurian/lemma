---
id: 'alin-quiz-03-undated-q87'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 87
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 8)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
---

## Problem

Diberikan matriks $C$ yang mempunyai inverse, dan $3$ adalah nilai eigen $C$. Tentukan nilai eigen dari $C^T$, $C^{-1}$, $C^0$, $C^2$, dan $C^7$.

## Hint

If $Cx = 3x$, compute $C^T$, $C^{-1}x$ and $C^mx$.

## Solution

Let $Cx = 3x$ with $x \neq 0$. Then $C^T$ has eigenvalue $3$ (same characteristic polynomial), $C^{-1}x = \tfrac{1}{3}x$, $C^0x = x$, $C^2x = 9x$ and $C^7x = 3^7x$. Hence the eigenvalues are $3$ for $C^T$, $\tfrac{1}{3}$ for $C^{-1}$, $1$ for $C^0$, $3^2 = 9$ for $C^2$ and $3^7 = 2187$ for $C^7$.

## Rubric Notes

Official answer (verbatim table from the key): $C^T = 3$, $C^{-1} = \frac{1}{3}$, $C^0 = 1$, $C^2 = 3^2$, $C^7 = 3^7$.
