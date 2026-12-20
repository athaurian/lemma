---
id: "alin-quiz-04-undated-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "Quiz 4 Aljabar Linear"
paper_slug: "alin-quiz-04-undated"
question_number: 10
question_label: "10"
points: 1
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "False"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Quiz 4.pdf (p. 5)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Moodle attempt printout. The marked radio button was the student's own answer, not an official key, so the answer was derived independently."
---

## Problem

Setiap matriks persegi yang kolom-kolomnya ortogonal maka matriks tersebut ortogonal.

## Hint

Compare the two notions: pairwise orthogonal columns versus an orthonormal set of columns.

## Solution

An orthogonal matrix must satisfy $A^T A = I$, which means its columns are orthonormal: pairwise orthogonal **and** of length $1$. Pairwise orthogonal columns alone only give a diagonal $A^T A$.

Counterexample: $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$. Its columns $(2,0)$ and $(0,1)$ are orthogonal, but $A^T A = \begin{bmatrix} 4 & 0 \\ 0 & 1 \end{bmatrix} \neq I$. Hence the statement is **False**.
