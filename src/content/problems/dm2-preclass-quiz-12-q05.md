---
id: "dm2-preclass-quiz-12-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 12 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-12"
question_number: 5
question_label: "5"
points: 13
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 12_ Attempt review.pdf (pp. 11-13)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (Mark 13.00 out of 13.00, overall grade 100.00/100.00). Each item prints Mark 1.00 out of 1.00."
  - "Five matching items, each a multi-select over Lintasan Hamilton, Sirkuit Hamilton and Tidak keduanya. The printed option order is shuffled per item, so the Problem section lists the three options in a fixed order and the correct selections are recorded in Rubric Notes."
  - "Item 4 asks for the underlying undirected graph of the printed directed graph. The figure keeps the printed directions."
  - "The graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-12-q05-fig1.tex to -fig5.tex) and compared against the source renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Untuk setiap graf berikut, tentukan apakah memiliki lintasan atau sirkuit hamilton.

1. ![Six vertices a, d, e on top and b, c, f below, with edges a-b, a-c, b-c, c-d, c-f, d-e, e-f](/diagrams/dm2-preclass-quiz-12-q05-fig1.svg)

   - Lintasan Hamilton
   - Sirkuit Hamilton
   - Tidak keduanya

2. ![Six vertices a, b on top, c in the middle, d, e, f below, with edges a-b, a-d, a-c, b-c, b-e, c-e, d-e, e-f](/diagrams/dm2-preclass-quiz-12-q05-fig2.svg)

   - Lintasan Hamilton
   - Sirkuit Hamilton
   - Tidak keduanya

3. ![Five vertices v1, v2, v3, v4, v5, with edges v5-v1, v5-v2, v5-v3, v5-v4, v1-v4, v1-v3, v2-v3, v3-v4](/diagrams/dm2-preclass-quiz-12-q05-fig3.svg)

   - Lintasan Hamilton
   - Sirkuit Hamilton
   - Tidak keduanya

4. Underlying undirected graph dari graf berikut.

   ![Directed 4 by 3 grid on vertices a to l, with arrows on every edge](/diagrams/dm2-preclass-quiz-12-q05-fig4.svg)

   - Lintasan Hamilton
   - Sirkuit Hamilton
   - Tidak keduanya

5. ![Five vertices a, b on top, c, e below and d on the diagonal c-b, with edges a-b, a-c, c-e, e-b, c-d, d-b](/diagrams/dm2-preclass-quiz-12-q05-fig5.svg)

   - Lintasan Hamilton
   - Sirkuit Hamilton
   - Tidak keduanya

## Hint

A Hamilton circuit visits every vertex exactly once and returns to its start, and a Hamilton path visits every vertex exactly once without returning. Look for a vertex of degree 1 to rule out a circuit, and try to chain forced low-degree vertices.

## Solution

1. A Hamilton path is $a \to b \to c \to d \to e \to f$. No Hamilton circuit exists: $a, b, d, e, f$ all have degree 2, so every circuit would have to use both edges at each of them, and then $c$ would have to use four edges ($c-a$, $c-b$, $c-d$, $c-f$) although a circuit uses exactly two at every vertex.
2. Vertex $f$ has degree 1, so no Hamilton circuit exists. A Hamilton path is $f \to e \to d \to a \to b \to c$.
3. A Hamilton circuit is $v_2 \to v_5 \to v_1 \to v_4 \to v_3 \to v_2$, which is also a Hamilton path.
4. The underlying undirected graph is the $4 \times 3$ grid. A Hamilton circuit is $a \to b \to c \to f \to e \to h \to i \to l \to k \to j \to g \to d \to a$.
5. A Hamilton path is $a \to b \to d \to c \to e$. No Hamilton circuit exists: $a$ and $e$ have degree 2, so a circuit would have to contain $a-b$, $a-c$, $e-b$ and $e-c$, after which $b$ and $c$ already have two incident circuit edges each and $d$ could not be included.

## Rubric Notes

Point weight printed in the source: Question 5, Mark 13.00 out of 13.00 (Correct). Each item prints Mark 1.00 out of 1.00 and lists its correct answer.

Official correct answers (verbatim from the review):

1. Lintasan Hamilton
2. Lintasan Hamilton
3. Lintasan Hamilton, Sirkuit Hamilton
4. Lintasan Hamilton, Sirkuit Hamilton
5. Lintasan Hamilton

Every verdict was re-checked by exhaustive search in Python.
