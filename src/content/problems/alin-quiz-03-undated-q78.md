---
id: 'alin-quiz-03-undated-q78'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 78
question_label: 'B.E'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 6)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS 3*).'
---

## Problem

Diberikan matriks $A$ yang mempunyai inverse dan diketahui $4$ adalah nilai eigen dari $A$, tentukan salah satu nilai eigen dari $A^T$, $A^{-1}$, $A^0$, $A^2$, $A^{11}$.

## Hint

Apply $A^m$ to an eigenvector and use $A^{-1}A = I$ for the negative power.

## Solution

Let $Ax = 4x$ with $x \neq 0$. Then $A^T$ has eigenvalue $4$ (same characteristic polynomial), $A^{-1}x = \tfrac{1}{4}x$, $A^0x = x$ (eigenvalue $1$), $A^2x = 16x$, and $A^{11}x = 4^{11}x$. So one eigenvalue of each matrix is:

| Matrix | Eigenvalue |
| --- | --- |
| $A^T$ | $4$ |
| $A^{-1}$ | $\tfrac{1}{4}$ |
| $A^0$ | $1$ |
| $A^2$ | $16$ |
| $A^{11}$ | $4^{11}$ |
