---
id: "alin-quiz-02-2024-q44"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 44
question_label: "44"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$a \cdot b = b \cdot a = 0$'
  - key: 'b'
    text: 'jika $c$ tegak lurus $a$ dan $c$ tegak lurus $b$, maka $c = 0$'
  - key: 'c'
    text: 'terdapat vektor yang tegak lurus dengan $a$ dan $b$'
  - key: 'd'
    text: '$a + \lambda b = 0$ mempunyai solusi tidak trivial'
  - key: 'e'
    text: 'terdapat vektor yang sejajar dengan $a$ dan juga $b$'
correct_choice: "d"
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

Diberikan vektor-vektor di $R^n$: $a$ dan $b$ yang saling tegak lurus, kesimpulan berikut yang SALAH adalah

a. $a \cdot b = b \cdot a = 0$

b. jika $c$ tegak lurus $a$ dan $c$ tegak lurus $b$, maka $c = 0$

c. terdapat vektor yang tegak lurus dengan $a$ dan $b$

d. $a + \lambda b = 0$ mempunyai solusi tidak trivial

e. terdapat vektor yang sejajar dengan $a$ dan juga $b$

## Hint

If $a + \lambda b = 0$, take the dot product with $a$.

## Solution

The statement that fails is d. Suppose $a \neq 0$ and $a \perp b$, and that $a + \lambda b = 0$. Dotting with $a$ gives
$$a \cdot a + \lambda (a \cdot b) = \|a\|^2 = 0,$$
a contradiction. So the only solution is $\lambda = 0$, which is trivial. Meanwhile a holds by orthogonality, c holds (for example $a \times b$ in $R^3$, or the zero vector), e holds with the zero vector, and b is true in $R^2$ (the orthogonal complement of two perpendicular nonzero vectors is trivial).

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $a + \lambda b = 0$ mempunyai solusi tidak trivial.
