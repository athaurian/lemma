---
id: "dm2-postclass-quiz-09-q01"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 09 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-09-a"
question_number: 1
question_label: "1A"
points: 35
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ9/Solusi PCQ-09.pdf (p. 1)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source; the Problem section recovers the statement printed there."
  - "Academic year and term inferred from the printed date (Kamis, 23 April 2026) as 2025/2026 Even."
  - "The sheet prints three versions side by side marked [AA], [BB], [CC]; this entry is [AA] (Tipe A)."
  - "The official Hasse diagram disagrees with the printed relation R_1 (see Rubric Notes)."
---

## Problem

Buatlah diagram Hasse dari poset

$$(\{1,2,3,4,5,6\}, R_1) = \{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6), (1,2), (2,6), (1,6), (1,3), (3,4), (1,4), (3,5), (1,5)\}.$$

## Hint

Drop the reflexive pairs and the pairs implied by transitivity: $y$ covers $x$ when $x \mathrel{R_1} y$ and no third element lies strictly between them. Then place each element above the elements it covers.

## Solution

Removing the reflexive pairs $(k,k)$ leaves

$$(1,2), (2,6), (1,6), (1,3), (3,4), (1,4), (3,5), (1,5).$$

Since $1 < 2 < 6$, $1 < 3 < 4$ and $1 < 3 < 5$, the pairs $(1,6)$, $(1,4)$ and $(1,5)$ follow by transitivity, so the covering relations are

$$1 \prec 2, \quad 2 \prec 6, \quad 1 \prec 3, \quad 3 \prec 4, \quad 3 \prec 5.$$

The Hasse diagram is:

![Hasse diagram of the poset](/diagrams/dm2-postclass-quiz-09-q01-fig1.svg)

## Rubric Notes

Point weight printed in the source: SOAL 1 [35 poin].

Official solution diagram: $6$ above $2$, $4$ above $3$, and $5$ on the middle level to the right, drawn directly above $1$, with edges $\{6,2\}$, $\{2,1\}$, $\{4,3\}$, $\{3,1\}$, $\{5,1\}$.

[Verification Note: the printed $R_1$ contains $(1,3)$ and $(3,5)$, so $3 \prec 5$ and $(1,5)$ is not a cover. The official diagram draws $5$ as a cover of $1$ and omits $3 \prec 5$. The Solution above follows $R_1$ as printed.]
