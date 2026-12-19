---
id: "dm2-postclass-quiz-10-q13"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 10 - Tipe C (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-10-c"
question_number: 1
question_label: "1C"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ10/Solution_REG-PCQ-10-C.pdf (p. 1)"
has_diagram: true
has_illegible: false
audit_notes:
  - "The source is an official solution sheet: every question is printed with its answer inline, so the Problem section keeps only the question and the printed answer is recorded in the Rubric Notes."
  - "Problem 1 asks for a drawing. The official drawing was redrawn as monochrome TikZ (pipeline/diagrams_src/dm2-postclass-quiz-10-q13-fig1.tex), compiled to SVG, and compared against the source crop."
  - "Academic year and term inferred from the printed date (Kamis, 30 April 2026) as 2025/2026 Even."
---

## Problem

Buatlah gambar dari graf tidak berarah $G_1 = (V_1, E_1)$ dengan $V_1 = \{a, b, c, d, e\}$ dan $E_1 = \{(a, e), (b, c), (b, d), (c, d), (d, e)\}$.

## Hint

Place the five vertices and draw exactly the pairs in $E_1$:

- $b$, $c$ and $d$ form a triangle
- $e$ joins $d$ and $a$

## Solution

The graph is fully specified by its vertex and edge lists, so the drawing only has to place $a, b, c, d, e$ and draw the five edges. A convenient placement puts the triangle $b-c-d$ in the middle, since $b$, $c$ and $d$ are mutually joined. Then $e$ attaches to $d$ and $a$ attaches to $e$, forming the path $d-e-a$.

The degree sequence is

$$d(a) = 1, \quad d(b) = 2, \quad d(c) = 2, \quad d(d) = 3, \quad d(e) = 2,$$

and the degrees sum to $10 = 2 \lvert E_1 \rvert$, as the handshaking lemma requires.

The official drawing of $G_1$ is reproduced below.

![Official drawing of G1](/diagrams/dm2-postclass-quiz-10-q13-fig1.svg)

## Rubric Notes

Point weight printed in the source: 15 points.

Official solution: the printed drawing of $G_1$, redrawn in the Solution section as a monochrome TikZ figure that matches the source. The sheet prints no further working for this item.