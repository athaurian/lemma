---
id: "dm2-preclass-quiz-10-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 3
question_label: "3"
points: 10
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "short-answer"
correct_choice: "68"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (10.00/10.00)."
  - "The number of vertices appears as the symbol $n$, drawn as a math glyph, and was read from the render."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Suatu graf terdiri dari $n$ vertex dan 272 edge. Jika setiap vertex-nya berderajat 8, berapa nilai $n$?

Tulis angkanya saja.

## Hint

The handshaking theorem relates the sum of all degrees to the number of edges.

## Solution

Every edge contributes 2 to the sum of the degrees, and the sum of the degrees is $8n$ because every vertex has degree 8. Hence

$$8n = 2 \cdot 272 = 544,$$

and $n = 68$.

## Rubric Notes

Point weight printed in the source: Question 3, Mark 10.00 out of 10.00 (Correct).

Official answer (verbatim from the review): 68.

The review quotes the handshaking theorem: "Jumlah derajat semua vertex dalam satu graf sama dengan dua kali jumlah sisi pada graf tersebut."

Re-checked with Python: $2 \cdot 272 / 8 = 68$.
