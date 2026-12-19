---
id: "dm2-postclass-quiz-12-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Post-Class Quiz 12 - Tipe A (Discrete Mathematics 2)"
paper_slug: "dm2-postclass-quiz-12-a"
question_number: 3
question_label: "3A"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 3)"
rubric_files:
  - "npc-guide/semester-2/MD2/Postclass/PCQ12/Solusi REG-PCQ-12.pdf (p. 3)"
has_diagram: false
has_illegible: false
audit_notes:
  - "Rubric-only unit: the solution sheet is the only source and it restates the problem. The Problem section recovers that statement."
  - "Tipe A, B and C are printed together on one sheet, so each variant is filed as its own problem (paper slugs -a, -b, -c)."
  - "Academic year and term inferred from the printed date (Kamis, 21 Mei 2026) as 2025/2026 Even."
  - "The rubric answers with a small drawing of the partition. It was read from the rendered page image and matches the computed 2-coloring, so it is transcribed here as two sets."
---

## Problem

Tentukan apakah graf $G = (\{a, b, c, d, e, f\}, \{(a, b), (b, c), (c, d), (d, e), (e, f), (f, a)\})$ adalah bipartite. Jika iya, tentukan partisinya. Jika tidak, jelaskan alasannya.

## Hint

A graph is bipartite exactly when its vertices can be 2-colored so that every edge joins different colors, equivalently when it has no odd cycle. Start from one vertex and propagate the colors along the edges.

## Solution

The graph is the single cycle $a - b - c - d - e - f - a$ of length 6. Color $a$ with $X$. Then $b \in Y$, $c \in X$, $d \in Y$, $e \in X$ and $f \in Y$. The last edge $f - a$ joins $Y$ to $X$, so there is no conflict, and a 6-cycle has even length.

So $G$ is bipartite, with the two parts

$$X = \{a, c, e\}, \qquad Y = \{b, d, f\}.$$

Every edge joins a vertex of $X$ to a vertex of $Y$, which is exactly the required partition.

## Rubric Notes

Official solution, verbatim: "$G$ adalah bipartite, dengan bentuk partisi" followed by a drawing of the graph split into its two parts. The drawing shows $\{a, c, e\}$ and $\{b, d, f\}$.

Re-checked with Python: the 2-coloring is consistent, gives the same partition, and every edge joins different parts.
