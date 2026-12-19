---
id: "dm2-postclass-quiz-10-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-a"
question_number: 2
question_label: "2A"
points: 5
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-A.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-A.pdf (p. 1)"
references:
  - kind: problem
    label: "Problem 1"
    id: dm2-postclass-quiz-10-q01
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answer is recorded in the Rubric Notes."
  - "Problem 2 refers to the graph G1 defined in Problem 1 of Tipe A, recorded in references."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Tentukanlah jumlah derajat semua vertex pada $G_1$ (tuliskan nilainya saja).

## Hint

Each edge adds 2 to the total degree (the handshaking lemma), or add the five vertex degrees of $G_1$ one by one.

## Solution

The degrees in $G_1$ are

$$d(a) = 2, \quad d(b) = 2, \quad d(c) = 2, \quad d(d) = 3, \quad d(e) = 1,$$

so the sum is $2 + 2 + 2 + 3 + 1 = 10$.

Equivalently, $G_1$ has 5 edges and each edge raises the total degree by 2, so the sum is $2 \cdot 5 = 10$.

## Rubric Notes

Point weight printed in the source: 5 points.

Official solution, verbatim: $10$.