---
id: "dm2-preclass-quiz-10-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 7
question_label: "7"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: '$H = (\{b,c,d\}, \{(b,c), (c,c), (c,d), (d,c)\})$'
  - key: "2"
    text: '$H = (\{b,c,d\}, \{(c,b), (c,d), (d,c), (d,d)\})$'
  - key: "3"
    text: '$H = (\{b,c,d\}, \{(c,b), (c,c), (c,d), (d,c)\})$'
  - key: "4"
    text: '$H = (\{b,c,d\}, \{(b,c), (c,b), (c,c), (c,d)\})$'
correct_choice: "3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (p. 11)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 7 correct (15.00/15.00)."
  - "The graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-10-q07-fig1.tex) and compared against a 300-600 DPI source crop."
  - "The answer options are math outlines in the source and were transcribed from 400-500 DPI region renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf $G$ berikut.

![Directed graph G on a, b, c, d, e: a to b, b to e, c to b, c to d, d to c, e to d, e to a, loops at c and e](/diagrams/dm2-preclass-quiz-10-q07-fig1.svg)

Manakah berikut ini yang merepresentasikan graf $H$, yaitu graf yang merupakan subgraf $G$ terinduksi terhadap $\{b, c, d\}$?

Select one:

1. $H = (\{b,c,d\}, \{(b,c), (c,c), (c,d), (d,c)\})$
2. $H = (\{b,c,d\}, \{(c,b), (c,d), (d,c), (d,d)\})$
3. $H = (\{b,c,d\}, \{(c,b), (c,c), (c,d), (d,c)\})$
4. $H = (\{b,c,d\}, \{(b,c), (c,b), (c,c), (c,d)\})$

## Hint

The subgraph induced by a vertex set keeps those vertices and every arc of $G$ whose two ends lie in the set, and drops everything else.

## Solution

Read the arcs of $G$ from the figure: $a \to b$, $b \to e$, $c \to b$, $c \to c$ (loop), $c \to d$, $d \to c$, $e \to d$, $e \to a$, $e \to e$ (loop).

Restrict to $\{b, c, d\}$. The arcs with both ends in the set are

$$c \to b, \quad c \to c, \quad c \to d, \quad d \to c,$$

so $H = (\{b,c,d\}, \{(c,b), (c,c), (c,d), (d,c)\})$, which is option 3.

Checking the other options: option 1 contains $(b,c)$, but the arrow between $b$ and $c$ points from $c$ to $b$, and it misses $(c,b)$. Option 2 contains $(d,d)$, but $G$ has no loop at $d$, and it misses $(c,c)$. Option 4 contains $(b,c)$ and misses $(d,c)$.

## Rubric Notes

Point weight printed in the source: Question 7, Mark 15.00 out of 15.00 (Correct).

Official correct answer (marked with a check in the review): option 3, $H = (\{b,c,d\}, \{(c,b), (c,c), (c,d), (d,c)\})$.

The induced subgraph was recomputed from the arc list of $G$ with Python and matches option 3.
