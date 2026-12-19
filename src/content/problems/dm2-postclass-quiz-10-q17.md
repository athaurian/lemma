---
id: "dm2-postclass-quiz-10-q17"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-c"
question_number: 5
question_label: "5C"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 2)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 2)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answer is recorded in the Rubric Notes."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Diberikan sebuah graf tidak berarah $G_3 = (V_3, E_3)$ dengan $V_3 = \{1, 2, 3, 4, 5\}$ dan $E_3 = \{(1, 1), (1, 2), (2, 3), (3, 4), (4, 2), (4, 5), (4, 5), (5, 5)\}$.

Tuliskanlah himpunan simpul dan himpunan sisi dari graf $G_4 = (V_4, E_4)$ yang terbentuk dari $G_3$ setelah dilakukan kontraksi pada sisi $(3, 4)$.

## Hint

Contracting $(3, 4)$ merges 3 and 4 into one new vertex $v$. Rewrite every edge with 3 and 4 replaced by $v$, and drop the contracted edge itself.

## Solution

Contracting the edge $(3, 4)$ merges 3 and 4 into a single vertex $v$, while 1, 2 and 5 are untouched:

$$V_4 = \{1, 2, 5, v\}.$$

Each edge of $G_3$ is rewritten with 3 and 4 replaced by $v$:

- $(1, 1)$ stays $(1, 1)$
- $(1, 2)$ stays $(1, 2)$
- $(2, 3)$ becomes $(2, v)$
- $(3, 4)$ is the contracted edge itself, which becomes a loop at $v$ and is removed
- $(4, 2)$ becomes $(v, 2)$
- $(4, 5)$ becomes $(v, 5)$, twice
- $(5, 5)$ stays $(5, 5)$

Hence

$$E_4 = \{(1, 1), (1, 2), (2, v), (v, 2), (v, 5), (v, 5), (5, 5)\}.$$

## Rubric Notes

Point weight printed in the source: 20 points.

Official solution, verbatim: $V_4 = \{1, 2, 5, v\}$ and $E_4 = \{(1, 1), (1, 2), (2, v), (v, 2), (v, 5), (v, 5), (5, 5)\}$.