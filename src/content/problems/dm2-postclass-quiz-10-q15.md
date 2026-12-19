---
id: "dm2-postclass-quiz-10-q15"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-c"
question_number: 3
question_label: "3C"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
references:
  - kind: problem
    label: "Problem 1"
    id: dm2-postclass-quiz-10-q13
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answer is recorded in the Rubric Notes."
  - "Problem 3 refers to the graph G1 defined in Problem 1 of Tipe C, recorded in references."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Graf $G_2 = (V_2, E_2)$ merupakan subgraf yang terinduksi dari $G_1$ oleh $\{a, b, c\}$. Tuliskanlah himpunan sisi dari graf $G_2$.

## Hint

An induced subgraph keeps the chosen vertices and exactly those edges of the original graph whose two endpoints are both chosen.

## Solution

The vertex set of $G_2$ is $V_2 = \{a, b, c\}$. Go through $E_1 = \{(a, e), (b, c), (b, d), (c, d), (d, e)\}$ and keep the edges with both endpoints in $V_2$:

- $(a, e)$: one endpoint $e$ is outside $V_2$
- $(b, c)$: both endpoints are inside $V_2$
- $(b, d)$ and $(c, d)$: one endpoint $d$ is outside $V_2$
- $(d, e)$: both endpoints $d$ and $e$ are outside $V_2$

Hence

$$E_2 = \{(b, c)\}.$$

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim: $E_2 = \{(b, c)\}$.