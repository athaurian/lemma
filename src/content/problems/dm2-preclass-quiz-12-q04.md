---
id: "dm2-preclass-quiz-12-q04"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-12"
question_number: 4
question_label: "4"
points: 13
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 12_ Attempt review.pdf (pp. 8-10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 4 correct (Mark 13.00 out of 13.00, overall grade 100.00/100.00). Each item prints Mark 1.00 out of 1.00."
  - "Five matching items, each a multi-select over Lintasan Euler, Sirkuit Euler and Tidak keduanya. The printed option order is shuffled per item, so the Problem section lists the three options in a fixed order and the correct selections are recorded in Rubric Notes."
  - "The graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-12-q04-fig1.tex to -fig5.tex) and compared against the source renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Untuk setiap graf berikut, tentukan apakah memiliki lintasan atau sirkuit euler.

1. ![Six vertices a, d, e on top and b, c, f below, with edges a-b, a-c, b-c, c-d, c-f, d-e, e-f](/diagrams/dm2-preclass-quiz-12-q04-fig1.svg)

   - Lintasan Euler
   - Sirkuit Euler
   - Tidak keduanya

2. ![Seven vertices a, g, f, e on top and b, c, d below, with edges a-g, g-f, f-e, a-b, b-g, g-c, c-f, f-d, d-e, b-c, c-d](/diagrams/dm2-preclass-quiz-12-q04-fig2.svg)

   - Lintasan Euler
   - Sirkuit Euler
   - Tidak keduanya

3. ![Five vertices v1, v2, v3, v4, v5, with edges v5-v1, v5-v2, v5-v3, v5-v4, v1-v4, v1-v3, v2-v3, v3-v4](/diagrams/dm2-preclass-quiz-12-q04-fig3.svg)

   - Lintasan Euler
   - Sirkuit Euler
   - Tidak keduanya

4. ![Seven vertices a, g, f, e along the bottom and b, c, d along the top, with edges a-g, g-f, f-e, a-b, b-g, b-c, c-d, c-f, c-e, d-e, d-f and a curved edge a-f](/diagrams/dm2-preclass-quiz-12-q04-fig4.svg)

   - Lintasan Euler
   - Sirkuit Euler
   - Tidak keduanya

5. ![Directed graph on a, b, c, d, e: a and b, a and d joined in both directions, c to b, b to e, e to c, e to d](/diagrams/dm2-preclass-quiz-12-q04-fig5.svg)

   - Lintasan Euler
   - Sirkuit Euler
   - Tidak keduanya

## Hint

For an undirected graph, an Euler circuit needs every degree even, and an Euler path needs exactly two odd vertices. For a directed graph, compare in-degree and out-degree at every vertex.

## Solution

A connected graph has an Euler circuit when every vertex has even degree, and an Euler path without a circuit when exactly two vertices have odd degree. In a directed graph a circuit needs $deg^{-}(v) = deg^{+}(v)$ at every vertex, and a path allows exactly one vertex with $deg^{+}-deg^{-} = 1$ and one with $deg^{-}-deg^{+} = 1$.

1. Degrees $a=2$, $b=2$, $c=4$, $d=2$, $e=2$, $f=2$. All are even, so the graph has an Euler circuit, and an Euler circuit is also an Euler path.
2. Degrees $a=2$, $g=4$, $f=4$, $e=2$, $b=3$, $c=4$, $d=3$. Exactly $b$ and $d$ are odd, so the graph has an Euler path but no Euler circuit.
3. Degrees $v_1=3$, $v_2=2$, $v_3=4$, $v_4=3$, $v_5=4$. Exactly $v_1$ and $v_4$ are odd, so the graph has an Euler path but no Euler circuit.
4. Degrees $a=3$, $b=3$, $c=4$, $d=3$, $e=3$, $f=5$, $g=3$. Six vertices are odd, so the graph has neither an Euler path nor an Euler circuit.
5. In-degree/out-degree: $a$ 2/2, $b$ 2/2, $c$ 1/1, $d$ 2/1, $e$ 1/2. Only $d$ (in minus out is 1) and $e$ (out minus in is 1) are unbalanced, so the directed graph has an Euler path from $e$ to $d$ but no Euler circuit.

## Rubric Notes

Point weight printed in the source: Question 4, Mark 13.00 out of 13.00 (Correct). Each item prints Mark 1.00 out of 1.00 and lists its correct answer.

Official correct answers (verbatim from the review):

1. Lintasan Euler, Sirkuit Euler
2. Lintasan Euler
3. Lintasan Euler
4. Tidak keduanya
5. Lintasan Euler

Every verdict was re-checked by exhaustive search in Python.
