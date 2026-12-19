---
id: "dm2-postclass-quiz-09-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 09 - Tipe B (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-09-b"
question_number: 1
question_label: "1B"
points: 35
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 1)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 23 April 2026) as 2025/2026 Even."
  - "The sheet prints three versions side by side marked [AA], [BB], [CC]; this entry is [BB] (Tipe B)."
---

## Problem

Buatlah diagram Hasse dari poset

$$(\{1,2,3,4,5,6\}, R_1) = \{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6), (2,3), (2,1), (1,4), (1,5), (1,6), (2,4), (2,5), (2,6)\}$$

## Hint

Drop the reflexive pairs and the pairs implied by transitivity: $y$ covers $x$ when $x \mathrel{R_1} y$ and no third element lies strictly between them. Then place each element above the elements it covers.

## Solution

Removing the reflexive pairs leaves

$$(2,3), (2,1), (1,4), (1,5), (1,6), (2,4), (2,5), (2,6).$$

Because $2 < 1 < 4,5,6$, the pairs $(2,4)$, $(2,5)$ and $(2,6)$ follow by transitivity, so the covering relations are

$$2 \prec 1, \quad 2 \prec 3, \quad 1 \prec 4, \quad 1 \prec 5, \quad 1 \prec 6.$$

The Hasse diagram has $2$ at the bottom, $3$ and $1$ on the next level, and $4$, $5$, $6$ on top above $1$:

![Hasse diagram of the poset](/diagrams/dm2-postclass-quiz-09-q02-fig1.svg)

## Rubric Notes

Point weight printed in the source: SOAL 1 [35 poin].

Official solution diagram: $6$, $4$, $5$ above $1$, $3$ beside $1$ above $2$, with edges $\{6,1\}$, $\{4,1\}$, $\{5,1\}$, $\{3,2\}$, $\{1,2\}$. It agrees with the covering relations of the printed $R_1$.
