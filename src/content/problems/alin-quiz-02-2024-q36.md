---
id: "alin-quiz-02-2024-q36"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 36
question_label: "36"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\frac{2}{3}$'
  - key: 'b'
    text: '$\frac{1}{12}$'
  - key: 'c'
    text: '$\frac{1}{6}$'
  - key: 'd'
    text: '$\frac{1}{96}$'
  - key: 'e'
    text: 'Tidak ada jawaban BENAR'
correct_choice: "a"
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

$\det(A) = 12$ dan $A$ berordo $3 \times 3$, maka $\det(2A^{-1}) = \dots$

a. $\frac{2}{3}$

b. $\frac{1}{12}$

c. $\frac{1}{6}$

d. $\frac{1}{96}$

e. Tidak ada jawaban BENAR

## Hint

For an $n \times n$ matrix, $\det(cA) = c^n \det(A)$ and $\det(A^{-1}) = 1/\det(A)$.

## Solution

Since $A$ is $3 \times 3$,
$$\det(2A^{-1}) = 2^3 \det(A^{-1}) = 8 \cdot \frac{1}{12} = \frac{2}{3}.$$
The common trap is $\det(A)/8 = 3/2$ (or $12/8$), which is why e may tempt: but $\frac{2}{3}$ is listed in a.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\frac{2}{3}$.

Re-checked with SymPy: for a $3 \times 3$ matrix with $\det(A) = 12$, $\det(2A^{-1}) = \frac{2}{3}$.
