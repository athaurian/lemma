---
id: "dm2-preclass-quiz-12-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-12"
question_number: 2
question_label: "2"
points: 24
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 12_ Attempt review.pdf (p. 4)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (24.00/24.00, overall grade 100.00/100.00)."
  - "Guided fill-in. The attempt answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "The directed graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-12-q02-fig1.tex) and compared against the source render."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diberikan graf berarah $G = (V, E)$ berikut:

![Directed graph on a, b, c, d: arcs a to b, d to a, c to d, b and c joined in both directions, a to c, d to b](/diagrams/dm2-preclass-quiz-12-q02-fig1.svg)

Graf $G$ memiliki sebanyak [Blank] verteks, dengan derajat-masuk dan derajat-keluar masing-masing verteks adalah sebagai berikut:

| verteks $v$ | $deg^{-}(v)$ | $deg^{+}(v)$ |
| --- | --- | --- |
| a | [Blank] | [Blank] |
| b | [Blank] | [Blank] |
| c | [Blank] | [Blank] |
| d | [Blank] | [Blank] |

Suatu multigraf berarah yang tidak memiliki verteks terisolasi akan memiliki sirkuit Euler jika dan hanya jika graf tersebut terhubung (*weakly connected*) dan $deg^{-}(v) = deg^{+}(v), \forall v \in V$. Maka, graf $G$ tersebut [Blank] sirkuit Euler.

Suatu multigraf berarah yang tidak memiliki verteks terisolasi akan memiliki lintasan Euler, namun tidak memiliki sirkuit Euler jika dan hanya jika graf tersebut terhubung (*weakly connected*) dan $deg^{-}(v) = deg^{+}(v), \forall v \in V$ kecuali untuk dua verteks $v_1, v_2 \in V$, yang mana $deg^{-}(v_1) - deg^{+}(v_1) = 1$ dan $deg^{+}(v_2) - deg^{-}(v_2) = 1$. Maka, graf $G$ tersebut [Blank] lintasan Euler.

## Hint

Read every arc as one contribution to the out-degree of its tail and the in-degree of its head. Then compare in-degree and out-degree vertex by vertex, which is what both Euler criteria test.

## Solution

The arcs of $G$ are $a \to b$, $d \to a$, $c \to d$, $b \to c$, $c \to b$, $a \to c$ and $d \to b$, so the graph has 4 vertices and 7 arcs. Counting them per vertex:

| vertex | $deg^{-}$ | $deg^{+}$ |
| --- | --- | --- |
| a | 1 (from d) | 2 (to b, c) |
| b | 3 (from a, c, d) | 1 (to c) |
| c | 2 (from b, a) | 2 (to d, b) |
| d | 1 (from c) | 2 (to a, b) |

In-degrees and out-degrees both sum to 7.

- **Euler circuit:** requires $deg^{-}(v) = deg^{+}(v)$ at every vertex. It fails at $a$ (out minus in is 1), $b$ (in minus out is 2) and $d$ (out minus in is 1), so no Euler circuit exists.
- **Euler path:** requires all vertices balanced except at most one with out minus in equal to 1 and at most one with in minus out equal to 1. Vertex $b$ has in minus out equal to 2, more than 1, so no Euler path exists either.

Both blanks read "tidak memiliki".

## Rubric Notes

Point weight printed in the source: 24.00, attempt scored 24.00/24.00 (Question 2, state Correct).

Accepted values (every blank in the review is marked correct):

| Blank | Accepted value |
| --- | --- |
| vertex count | 4 |
| $deg^{-}(a)$, $deg^{+}(a)$ | 1, 2 |
| $deg^{-}(b)$, $deg^{+}(b)$ | 3, 1 |
| $deg^{-}(c)$, $deg^{+}(c)$ | 2, 2 |
| $deg^{-}(d)$, $deg^{+}(d)$ | 1, 2 |
| graph G, Euler circuit | tidak memiliki |
| graph G, Euler path | tidak memiliki |

All counts were re-checked in Python.
