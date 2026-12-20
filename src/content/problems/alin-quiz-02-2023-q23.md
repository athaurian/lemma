---
id: "alin-quiz-02-2023-q23"
course: "alin"
academic_year: "2023/2024"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 2 Aljabar Linear (2023/2024 Ganjil)"
paper_slug: "alin-quiz-02-2023"
question_number: 23
question_label: "23"
points: 1
language: "id"
topics:
  - "determinants"
  - "matrix-algebra"
difficulty: 2
question_format: "true-false"
choices:
  - key: 'True'
    text: 'True'
  - key: 'False'
    text: 'False'
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis 2023／2024 Ganjil/2_organized.pdf (p. 23)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt-review printout. The printed correct answer is kept out of the statement and recorded in Rubric Notes."
  - "Academic year and term are not printed on the page (attempt dated 25/09/23); taken from the archive folder Kuis 2023／2024 Ganjil."
---

## Problem

Jika $A$ adalah matriks simetri, maka $adj(A)$ juga simetri.

True

False

## Hint

Use $adj(A^T) = adj(A)^T$ together with $A = A^T$.

## Solution

The statement is True. For any square matrix $M$, $adj(M^T) = adj(M)^T$, and taking transposes twice returns $M$. If $A$ is symmetric, $A = A^T$, so

$$adj(A) = adj(A^T) = adj(A)^T,$$

which says exactly that $adj(A)$ is symmetric. (For invertible $A$ this also follows from $adj(A) = \det(A) A^{-1}$.)

## Rubric Notes

Moodle review: Question 23, Correct, Mark 1.00 out of 1.00.

Official answer (verbatim): True.