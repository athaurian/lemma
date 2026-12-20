---
id: 'alin-quiz-03-undated-q67'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 67
question_label: 'B.2'
points: 10
language: "id"
topics:
  - 'eigenvalues-and-eigenvectors'
difficulty: 2
question_format: 'short-answer'
correct_choice: null
verification: "rubric-verified"
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 3)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS *3).'
---

## Problem

Diberikan matriks $C$ yang mempunyai inverse, dan $-3$ adalah nilai eigen $C$. Tentukan nilai eigen dari $C^T$, $C^{-1}$, $C^0$, $C^2$, dan $C^6$.

## Hint

If $Cx = \lambda x$ with $x \neq 0$, what happens to $C^T$, $C^{-1}$ and $C^m$?

## Solution

Let $Cx = -3x$ with $x \neq 0$. Then $C^T$ has the same characteristic polynomial as $C$, so $-3$ is also an eigenvalue of $C^T$ (for a concrete eigenvector, use a left eigenvector, or note $C$ and $C^T$ have the same eigenvalues). Since $C$ is invertible, $C^{-1}x = -\tfrac{1}{3}x$. Also $C^0x = x$, $C^2x = (-3)^2x = 9x$, and $C^6x = (-3)^6x = 729x$. Hence the eigenvalues are: $C^T \to -3$, $C^{-1} \to -\tfrac{1}{3}$, $C^0 \to 1$, $C^2 \to 9$, $C^6 \to 729$.

## Rubric Notes

Official answer (verbatim table from the key): $C^T = -3$, $C^{-1} = \frac{1}{-3}$, $C^0 = 1$, $C^2 = (-3)^2$, $C^6 = (-3)^6$.
