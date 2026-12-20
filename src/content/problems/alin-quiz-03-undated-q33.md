---
id: 'alin-quiz-03-undated-q33'
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: 'Kuis 3 Aljabar Linear'
paper_slug: "alin-quiz-03-undated"
question_number: 33
question_label: '33'
points: 1
language: "id"
topics:
  - 'matrix-algebra'
  - 'vector-spaces'
difficulty: 2
question_format: 'mcq'
choices:
  - key: 'a'
    text: 'Himpunan semua matriks simetris'
  - key: 'b'
    text: 'Himpunan semua matriks diagonal'
  - key: 'c'
    text: 'Himpunan semua matriks orthogonal'
  - key: 'd'
    text: 'Himpunan semua matriks segitiga atas'
correct_choice: 'c'
verification: 'self-derived'
source_files:
  - 'npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Alin_Quiz_3.pdf (p. 17)'
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - 'Moodle attempt printout. The marked radio button was the student''s own answer, not an official key, so the answer was derived independently.'
---

## Problem

$M$ adalah himpunan semua matriks $n \times n$. Subhimpunan dari $M$ berikut ini yang bukan subruang $M$ adalah ...

a. Himpunan semua matriks simetris

b. Himpunan semua matriks diagonal

c. Himpunan semua matriks orthogonal

d. Himpunan semua matriks segitiga atas

## Hint

Check closure under addition and scalar multiplication for each family.

## Solution

Symmetric, diagonal and upper triangular matrices are each closed under addition and scalar multiplication and contain the zero matrix, so a, b and d are subspaces. Orthogonal matrices are not: the zero matrix is not orthogonal, and with $A,I$ orthogonal, $A + I$ need not be (for $A = -I$, $-I + I = 0$ is not orthogonal, and $2I$ is not orthogonal either since $(2I)(2I)^T = 4I \neq I$). Hence c is not a subspace.
