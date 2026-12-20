---
id: "alin-quiz-02-2024-q30"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 30
question_label: "30"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Tidak ada jawaban BENAR'
  - key: 'b'
    text: '$\{1, \sin^2 x, \cos^2 x\}$'
  - key: 'c'
    text: '$\{x, 1+x, \sin x\}$'
  - key: 'd'
    text: '$\{\sin x, x+x^2, x^2+x^3\}$'
  - key: 'e'
    text: '$\{2x, \sin x \cos x, x^2\}$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1-2)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Berikut ini himpunan di ruang vektor $C[0,1]$ yang bergantung linear

a. Tidak ada jawaban BENAR

b. $\{1, \sin^2 x, \cos^2 x\}$

c. $\{x, 1+x, \sin x\}$

d. $\{\sin x, x+x^2, x^2+x^3\}$

e. $\{2x, \sin x \cos x, x^2\}$

## Hint

Look for an identity relating the functions, for instance a trigonometric one.

## Solution

The set in b is dependent because
$$\sin^2 x + \cos^2 x - 1 = 0$$
is a nontrivial linear relation with coefficients $1, 1, -1$. The other listed sets are not dependent: for c, $c_1 x + c_2(1+x) + c_3\sin x = 0$ at $x = 0$ gives $c_2 = 0$, and then $x$ and $\sin x$ are independent (evaluate at $x = \pi$ and $x = \pi/2$ to get $c_1 = c_3 = 0$). For d, the degrees $1 < 2 < 3$ of $x$, $x+x^2$, $x^2+x^3$ show independence after ordering by degree, and e similarly pairs distinct degrees $1, 1, 2$ with the independent functions $x$, $\sin x\cos x$, $x^2$.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\{1, \sin^2 x, \cos^2 x\}$.
