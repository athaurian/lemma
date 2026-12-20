---
id: "alin-quiz-02-2024-q32"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 32
question_label: "32"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\{(1,0,9),(0,1,0),(2,-1,-2)\}$'
  - key: 'b'
    text: '$\{(0,0,0),(1,0,0),(0,1,0),(0,0,5)\}$'
  - key: 'c'
    text: 'Semua jawaban lainnya salah'
  - key: 'd'
    text: '$\{(1,0,0),(0,1,0),(2,-1,-1)\}$'
  - key: 'e'
    text: '$\{(1,0,0),(0,1,0),(1,-2,0)\}$'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Berikut ini adalah himpunan di $R^3$ yang bebas linear

a. $\{(1,0,9),(0,1,0),(2,-1,-2)\}$

b. $\{(0,0,0),(1,0,0),(0,1,0),(0,0,5)\}$

c. Semua jawaban lainnya salah

d. $\{(1,0,0),(0,1,0),(2,-1,-1)\}$

e. $\{(1,0,0),(0,1,0),(1,-2,0)\}$

## Hint

For three vectors in $R^3$, compute the determinant of the matrix whose rows they form.

## Solution

- b contains the zero vector, so it is dependent.
- e is dependent: $(1,-2,0) = (1,0,0) - 2(0,1,0)$.
- d is independent: $\det\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 2 & -1 & -1 \end{bmatrix} = -1 \neq 0$.
- a is independent too: $\det\begin{bmatrix} 1 & 0 & 9 \\ 0 & 1 & 0 \\ 2 & -1 & -2 \end{bmatrix} = -20 \neq 0$.

The official key accepts only d.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\{(1,0,0),(0,1,0),(2,-1,-1)\}$.

[Verification Note: SymPy gives $\det\{(1,0,9),(0,1,0),(2,-1,-2)\} = -20 \neq 0$, so option a is linearly independent as well. The item has two correct options under the printed wording, and the key marks the student's choice a as incorrect.]
