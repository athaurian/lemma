---
id: "alin-quiz-02-2024-q42"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 42
question_label: "42"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '16'
  - key: 'b'
    text: 'Tidak ada jawaban BENAR'
  - key: 'c'
    text: '48'
  - key: 'd'
    text: '6'
  - key: 'e'
    text: '162'
correct_choice: "c"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Diketahui bahwa $\det(A) = 3$ dan $A$ berordo $4 \times 4$, maka $\det(2A) = \dots$

a. 16

b. Tidak ada jawaban BENAR

c. 48

d. 6

e. 162

## Hint

Multiplying by a scalar multiplies the contribution of every row.

## Solution

For a $4 \times 4$ matrix, $\det(cA) = c^4\det(A)$. Hence
$$\det(2A) = 2^4 \cdot 3 = 16 \cdot 3 = 48.$$
(Option e is $2 \cdot 3^4$, which mixes up which factor is raised to the fourth power.)

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: 48.

Re-checked with SymPy: for a $4 \times 4$ matrix with $\det(A) = 3$, $\det(2A) = 48$.
