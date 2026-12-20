---
id: "alin-quiz-npc-pr-2-26092017-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "quiz"
assessment_title: "PR 2 Aljabar Linier"
paper_slug: "alin-quiz-npc-pr-2-26092017"
question_number: 1
question_label: "A.1"
points: 3
language: "id"
topics:
  - "determinants"
difficulty: 2
question_format: "true-false"
choices:
  - key: "BENAR"
    text: "BENAR"
  - key: "SALAH"
    text: "SALAH"
correct_choice: "BENAR"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/PR tapi bentuk soalnya kek kuis/PR 2_26092017.pdf (p. 1)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The paper prints neither an academic year nor a term; only the deadline (Rabu, 4 Oktober 2017) appears, so both fields are Unknown."
---

## Problem

A. Jawablah dengan Benar/Salah untuk pernyataan-pernyataan berikut ini disertai dengan penjelasan Anda.

1. [3] Jika $B$ dan $C$ adalah matriks persegi dengan ordo sama dan $B$ mempunyai invers, maka $\det(BCB^{-1}) = \det(C)$.

Penjelasan :

## Hint

The determinant is multiplicative, and an invertible matrix has a nonzero determinant with $\det(B^{-1}) = 1/\det(B)$.

## Solution

**Benar** (true). For square matrices of the same order the determinant is multiplicative, so

$$\det(BCB^{-1}) = \det(B)\det(C)\det(B^{-1}).$$

Because $B$ is invertible, $\det(B) \neq 0$ and $\det(B^{-1}) = 1/\det(B)$. Substituting,

$$\det(BCB^{-1}) = \det(B)\det(C)\frac{1}{\det(B)} = \det(C).$$

Equivalently, $BCB^{-1}$ is similar to $C$, and similar matrices have equal determinants.