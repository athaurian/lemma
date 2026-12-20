---
id: "alin-quiz-02-2024-q41"
course: "alin"
academic_year: "2024/2025"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (4 Oktober 2024)"
paper_slug: "alin-quiz-02-2024"
question_number: 41
question_label: "41"
points: 1
language: "id"
topics:
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "mcq"
choices:
  - key: 'a'
    text: '$(1,3,-1)$'
  - key: 'b'
    text: '$(-1,-3,-5,1)$'
  - key: 'c'
    text: '$(2,3,4,1)$'
  - key: 'd'
    text: '$(2,4,6,0)$'
  - key: 'e'
    text: '$(3,5,7,1)$'
correct_choice: "e"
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

Jika $a = (1,2,3,0)$ dan $b = (1,1,1,1)$, maka $2a + b = \dots$

a. $(1,3,-1)$

b. $(-1,-3,-5,1)$

c. $(2,3,4,1)$

d. $(2,4,6,0)$

e. $(3,5,7,1)$

## Hint

Scale each component of $a$ by 2, then add $b$ componentwise.

## Solution

$2a = (2,4,6,0)$, hence
$$2a + b = (2+1, 4+1, 6+1, 0+1) = (3,5,7,1).$$

## Rubric Notes

Official answer (Moodle review, verbatim): The correct answer is: $(3,5,7,1)$.

Re-checked with SymPy: $2(1,2,3,0) + (1,1,1,1) = (3,5,7,1)$.
