---
id: "dm2-preclass-quiz-10-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 4
question_label: "4"
points: 10
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "10"
  - "15"
  - "16"
  - "32"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (10.00/10.00)."
  - "The graph symbols K_5, C_15, W_8 and Q_4 are math glyphs and were read from the render."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tuliskan jumlah edge yang dimiliki oleh setiap graf khusus berikut.

- $K_5$: [Blank]
- $C_{15}$: [Blank]
- $W_8$: [Blank]
- $Q_4$: [Blank]

## Hint

Recall the shapes: $K_n$ joins every pair of vertices, $C_n$ is a single cycle, $W_n$ is a cycle with a hub joined to every rim vertex, and $Q_n$ is the $n$-cube of bit strings.

## Solution

- $K_5$: every pair of the 5 vertices is joined, which gives $\binom{5}{2} = 10$ edges.
- $C_{15}$: the cycle through 15 vertices has 15 edges.
- $W_8$: the rim is a cycle with 8 edges and the hub connects to each of the 8 rim vertices, giving $8 + 8 = 16$ edges.
- $Q_4$: the 4-cube has $2^4 = 16$ vertices, each of degree 4, so by the handshaking theorem it has $16 \cdot 4 / 2 = 32$ edges.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 10.00 out of 10.00 (Correct).

Official answers in the review, all marked correct: $K_5 = 10$, $C_{15} = 15$, $W_8 = 16$, $Q_4 = 32$.

All four values were re-checked with Python from the definitions.
