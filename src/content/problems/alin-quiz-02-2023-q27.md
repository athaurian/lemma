---
id: "alin-quiz-02-2023-q27"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 27
question_label: "27"
points: 1
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "False"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Jika $\det(A) = 4$ dan $A$ berukuran $3 \times 3$, maka $\det(adj(A)) = 4^3$.

True

False

## Hint

Use $\det(adj(A)) = \det(A)^{n-1}$ with $n = 3$.

## Solution

The statement is False. For an $n \times n$ matrix, $\det(adj(A)) = \det(A)^{n-1}$. Here $n = 3$ and $\det(A) = 4$, so

$$\det(adj(A)) = 4^2 = 16 \neq 4^3 = 64.$$

## Rubric Notes

Moodle review: Question 27, Correct, Mark 1.00 out of 1.00.

Lecturer note (verbatim): untuk setiap matriks persegi A berukuran $n \times n$ berlaku: $det(adj(A)) = (detA)^{n-1}$.

Official answer (verbatim): False.