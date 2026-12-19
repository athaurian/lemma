---
id: "dm2-preclass-quiz-13-q08"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 13 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-13"
question_number: 8
question_label: "8"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "Benar"
  - "Salah"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Benar"
  - "Salah"
  - "Benar"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 13_ Attempt review.pdf (p. 1)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 8 correct (15.00/15.00, overall grade 100.00/100.00)."
  - "The three graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-13-q08-fig1.tex to fig3.tex) and compared against the source crops."
  - "The matchings X and the Benar/Salah dropdowns are MathJax elements without a text layer. The filled values were read from the 150 DPI render and the answers come from the review."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

1. Perhatikan graf $G_1$ berikut.

   ![7-vertex graph G1 on a to g](/diagrams/dm2-preclass-quiz-13-q08-fig1.svg)

   Untuk setiap pernyataan berikut, tentukan benar atau salah jika dikaitkan dengan graf $G_1$.

   - $X = \{(a,g),(b,f),(d,e)\}$ merupakan maximal matching [Blank]
   - $G_1$ memiliki perfect matching [Blank]
   - $G_1$ memiliki maximum matching berukuran 3 [Blank]
   - $G_1$ memiliki complete matching [Blank]

2. Perhatikan graf $G_2$ berikut

   ![6-vertex graph G2 on a to f](/diagrams/dm2-preclass-quiz-13-q08-fig2.svg)

   Untuk setiap pernyataan berikut, tentukan benar atau salah jika dikaitkan dengan graf $G_2$.

   - $X = \{(a,d),(b,f),(c,e)\}$ merupakan maximal matching [Blank]
   - $G_2$ memiliki perfect matching [Blank]
   - $G_2$ memiliki maximum matching berukuran 3 [Blank]
   - $G_2$ memiliki complete matching [Blank]

3. Perhatikan graf $G_3$ berikut.

   ![6-vertex graph G3 on a to f](/diagrams/dm2-preclass-quiz-13-q08-fig3.svg)

   Untuk setiap pernyataan berikut, tentukan benar atau salah jika dikaitkan dengan graf $G_3$.

   - $X = \{(a,e),(c,d)\}$ merupakan maximal matching [Blank]
   - $G_3$ memiliki perfect matching [Blank]
   - $G_3$ memiliki maximum matching berukuran 2 [Blank]
   - $G_3$ memiliki complete matching [Blank]

## Hint

A matching is maximal when no edge can be added, and maximum when it has the largest possible size. A perfect matching covers every vertex, which is impossible on an odd number of vertices. A complete matching saturates every vertex of one side of a bipartition.

## Solution

**Part 1 ($G_1$, 7 vertices).** The edges are $a-g$, $a-c$, $a-e$, $b-c$, $b-e$, $b-f$, $c-d$, $d-e$, $d-f$, so $G_1$ is bipartite with parts $\{a,b,d\}$ and $\{c,e,f,g\}$.

- $X = \{(a,g),(b,f),(d,e)\}$ is a matching of 3 edges that covers 6 vertices, and only $c$ is exposed. Since an edge can only be added between two exposed vertices, $X$ is maximal: Benar.
- A perfect matching would cover all 7 vertices, impossible with an odd number: Salah.
- Any matching on 7 vertices has at most $\lfloor 7/2 \rfloor = 3$ edges, and $X$ reaches 3, which means the maximum matching has size 3: Benar.
- $X$ saturates the whole part $\{a,b,d\}$, so a complete matching exists: Benar.

**Part 2 ($G_2$, 6 vertices).** The edges are $a-b$, $b-c$, $c-d$, $c-e$, $a-d$, $b-f$, $f-d$, with bipartition $\{a,c,f\}$ and $\{b,d,e\}$.

- $X = \{(a,d),(b,f),(c,e)\}$ covers all 6 vertices, so it is a perfect matching, which makes it maximal: Benar.
- Perfect matching exists ($X$ itself): Benar.
- Its size is 3, the largest possible on 6 vertices: Benar.
- $X$ saturates both parts, so a complete matching exists: Benar.

**Part 3 ($G_3$, 6 vertices).** The edges are $a-b$, $b-c$, $a-d$, $a-e$, $c-d$, $c-e$, $d-f$, $e-f$, with bipartition $\{a,c,f\}$ and $\{b,d,e\}$.

- $X = \{(a,e),(c,d)\}$ leaves $b$ and $f$ exposed. The neighbours of $b$ are $a$ and $c$, and the neighbours of $f$ are $d$ and $e$, all covered by $X$, so no edge can be added and $X$ is maximal: Benar.
- A perfect matching exists, for example $\{(a,e),(b,c),(d,f)\}$: Benar.
- The maximum matching has size 3, so the statement that it has size 2 is false: Salah.
- A perfect matching is in particular a complete matching: Benar.

## Rubric Notes

Point weight printed in the source: Question 8, Mark 15.00 out of 15.00 (Correct).

Official answers in the review, in order: Benar, Salah, Benar, Benar, Benar, Benar, Benar, Benar, Benar, Benar, Salah, Benar.

All matchings and the bipartitions were re-checked with Python.
