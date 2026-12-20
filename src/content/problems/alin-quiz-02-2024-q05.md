---
id: "alin-quiz-02-2024-q05"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 5
question_label: "5"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "mcq"
choices:
  - key: 'a'
    text: 'Jika $A$ subset sebenarnya dari $B$, maka $B - A$ bebas linear'
  - key: 'b'
    text: 'Jika $A \cap B$ tidak kosong maka bebas linear'
  - key: 'c'
    text: 'Subset tak kosong dari $A$ atau $B$ pasti bebas linear'
  - key: 'd'
    text: 'Semua jawaban lainnya BENAR'
  - key: 'e'
    text: '$A \cup B$ mungkin bergantung linear'
correct_choice: "d"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2024／2025 Ganjil/Kuis 2 (4 Oktober 2024): Attempt review.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz-Quiz Tahun Lalu/Kuis 2 2024 Bahas.pdf (p. 1)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout: the printed key is kept out of the statement and recorded in Rubric Notes."
---
## Problem

Diberikan $A$ dan $B$ adalah subset yang bebas linear dari ruang vektor $V$, maka

a. Jika $A$ subset sebenarnya dari $B$, maka $B - A$ bebas linear

b. Jika $A \cap B$ tidak kosong maka bebas linear

c. Subset tak kosong dari $A$ atau $B$ pasti bebas linear

d. Semua jawaban lainnya BENAR

e. $A \cup B$ mungkin bergantung linear

## Hint

Every subset of a linearly independent set is again linearly independent. A union of two independent sets need not be.

## Solution

- a is true: $B - A \subseteq B$ and every subset of an independent set is independent.
- b is true: $A \cap B \subseteq A$, hence independent.
- c is true: a nonempty subset of $A$ (or of $B$) is independent.
- e is true as a possibility: in $R^2$ take $A = \{e_1, e_2\}$ and $B = \{e_1 + e_2\}$. Both are independent, but $A \cup B$ is dependent because $e_1 + e_2 - (e_1 + e_2) = 0$ is a nontrivial relation.

Since all the other statements hold, the answer is d.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: Semua jawaban lainnya BENAR.
