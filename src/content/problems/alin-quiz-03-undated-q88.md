---
id: 'alin-quiz-03-undated-q88'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear (Salinan semua kode soal)'
paper_slug: "alin-quiz-03-undated"
question_number: 88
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
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Salinan Kuis 3 (Semua kode soal).pdf (p. 8)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Answer key embedded in the source document (Salinan Kuis 3, kode soal KUIS **3).'
---

## Problem

Diketahui $k$ adalah nilai eigen dari $A$, maka

a. $k$ adalah akar persamaan karakteristik/$\det(A - kI) = 0$

b. terdapat vektor tak nol $x$ sedemikian hingga $Ax = kx$

c. SPL $(A-kI)x = 0$ mempunyai penyelesaian sebanyak tak hingga

## Hint

Show that the three statements are equivalent forms of the definition.

## Solution

By definition $k$ is an eigenvalue when some $x \neq 0$ satisfies $Ax = kx$ (b). That equation is $(A - kI)x = 0$, so $A - kI$ is singular, which is equivalent to $\det(A - kI) = 0$ (a). A homogeneous system with a nonzero solution has a solution space of dimension at least 1, hence infinitely many solutions over $R$ (c). The three statements are equivalent.

## Rubric Notes

Official answer (verbatim from the key): the three items a, b, c are the expected answer. Point weight printed in the source: 10.
