---
id: 'alin-quiz-03-undated-q69'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 69
question_label: 'B.4'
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

Diketahui $k$ adalah nilai eigen dari $A$, maka

a. $k$ adalah akar persamaan karakteristik/$\det(A - kI) = 0$

b. terdapat vektor tak nol $x$ sedemikian hingga $Ax = kx$

c. SPL $(A-kI)x = 0$ mempunyai penyelesaian sebanyak tak hingga

## Hint

These are three equivalent ways of stating the definition of an eigenvalue. Show the equivalence.

## Solution

By definition, $k$ is an eigenvalue of $A$ if there is $x \neq 0$ with $Ax = kx$ (b). Rewriting, $(A - kI)x = 0$, so $A - kI$ is singular, which is equivalent to $\det(A - kI) = 0$ (a). Since the homogeneous system has a nonzero solution and is defined over $R$, its solution set is a subspace of positive dimension, hence it has infinitely many solutions (c). All three statements are equivalent restatements of the same definition.

## Rubric Notes

Official answer (verbatim from the key): the three items a, b, c as listed in the problem are the expected answer. Point weight printed in the source: 10.
