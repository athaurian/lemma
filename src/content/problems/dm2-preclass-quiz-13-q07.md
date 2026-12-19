---
id: "dm2-preclass-quiz-13-q07"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 7
question_label: "7"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "merupakan"
  - "bukan merupakan"
  - "merupakan"
  - "bukan merupakan"
  - "bukan merupakan"
  - "merupakan"
  - "bukan merupakan"
  - "bukan merupakan"
  - "merupakan"
  - "merupakan"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 7 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "G1 and G2 are raster images in the source, drawn inline with the text. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q07-fig1.tex and fig2.tex) and compared against the source crops."
  - "The dropdown blanks are MathJax elements without a text layer. The filled values were read from the 150 DPI render and the answers come from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Lengkapi pernyataan-pernyataan berikut ini dengan tepat.

- Graf $G_1$: ![Tree on 7 vertices a to g](/diagrams/dm2-preclass-quiz-13-q07-fig1.svg) [Blank] graf bipartit
- Graf $G_2$: ![Complete graph K4 on a to d](/diagrams/dm2-preclass-quiz-13-q07-fig2.svg) [Blank] graf bipartit
- Graf $K_2$: [Blank] graf bipartit.
- Graf $K_4$: [Blank] graf bipartit.
- Graf $C_5$: [Blank] graf bipartit.
- Graf $C_6$: [Blank] graf bipartit.
- Graf $W_3$: [Blank] graf bipartit.
- Graf $W_4$: [Blank] graf bipartit.
- Graf $Q_3$: [Blank] graf bipartit.
- Graf $Q_4$: [Blank] graf bipartit.

## Hint

A graph is bipartite exactly when it has no odd cycle. Inspect each graph for triangles or odd cycles, and remember that trees and even cycles never have one.

## Solution

- $G_1$: the edges are $a-f$, $f-b$, $f-e$, $e-g$, $g-c$ and $g-d$, a tree on 7 vertices. Every tree is bipartite.
- $G_2$: it is $K_4$, so any two vertices are adjacent and no 2-colouring exists. Not bipartite.
- $K_2$: a single edge, bipartite.
- $K_4$: contains $K_3$, not bipartite.
- $C_5$: an odd cycle, not bipartite.
- $C_6$: an even cycle, bipartite.
- $W_3$: the wheel with 3 rim vertices is $K_4$, not bipartite.
- $W_4$: the wheel with 4 rim vertices contains triangles formed by the hub and two adjacent rim vertices, not bipartite.
- $Q_3$: the 3-cube of bit strings, bipartite by the parity of the bit sum.
- $Q_4$: the 4-cube of bit strings, bipartite by the parity of the bit sum.

## Rubric Notes

Point weight printed in the source: Question 7, Mark 15.00 out of 15.00 (Correct).

Official answers in the review, in order: merupakan, bukan merupakan, merupakan, bukan merupakan, bukan merupakan, merupakan, bukan merupakan, bukan merupakan, merupakan, merupakan.

$G_1$ and $G_2$ were re-checked with Python, $G_1$ is bipartite and $G_2$ is not.
