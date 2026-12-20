---
id: "alin-quiz-02-2024-q50"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 50
question_label: "50"
points: 1
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "mcq"
choices:
  - key: 'a'
    text: '$\{(0,0,0),(1,1,1),(2,2,2),\dots\}$'
  - key: 'b'
    text: '$R^2$'
  - key: 'c'
    text: '$\{(a,2a,b)|a,b \text{ bilangan real}\}$'
  - key: 'd'
    text: 'Semua jawaban lainnya salah'
  - key: 'e'
    text: '$\{(a,b,c)|ab \ge 0, a,b,c \text{ bilangan real}\}$'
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

Berikut ini merupakan subruang dari $R^3$

a. $\{(0,0,0),(1,1,1),(2,2,2),\dots\}$

b. $R^2$

c. $\{(a,2a,b)|a,b \text{ bilangan real}\}$

d. Semua jawaban lainnya salah

e. $\{(a,b,c)|ab \ge 0, a,b,c \text{ bilangan real}\}$

## Hint

Check zero and closure for each candidate.

## Solution

- c is a subspace: it contains $(0,0,0)$, and $(a,2a,b) + (a',2a',b') = (a+a', 2(a+a'), b+b')$ and $k(a,2a,b) = (ka, 2ka, kb)$ are again of the required form.
- a is only the integer multiples of $(1,1,1)$, so $\tfrac12(1,1,1)$ is missing.
- b is not a subset of $R^3$ (pairs, not triples).
- e fails closure under addition: $(1,0,0)$ and $(0,-1,0)$ both satisfy $ab \ge 0$, but their sum $(1,-1,0)$ has $ab = -1 < 0$.
- d is false because c works.

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $\{(a,2a,b)|a,b \text{ bilangan real}\}$.
