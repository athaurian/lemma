---
id: "dm2-quiz-04-q04"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Matematika Diskret 2 - Graphs"
paper_slug: "dm2-quiz-04"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
rubric_typo_suspected: true
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 3)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 4)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 3)"
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 4)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: only the solution sheet is archived, so the statement is recovered from the text it restates on page 3."
  - "The six graph images are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-quiz-04-q04-fig1.tex to -fig6.tex) and compared against the source renders."
  - "The rubric's part-a Euler path omits the second visit to d: the printed d, b, a, e, c, b, e uses the non-edge e-c, while the drawn trail is d, b, a, e, d, c, b, e. The rubric text is kept verbatim with a Verification Note."
  - "The rubric boxes the odd-degree vertices in colour (red for a, b, c and orange for f in part b, red for every vertex except e in part c). The monochrome redraw keeps the boxes, dashed for the orange one."
  - "Academic year and term are inferred from the printed date (Rabu, 24 Mei 2023) as 2022/2023 Even."
---

## Problem

4. Tentukan apakah graf-graf di bawah memiliki sirkuit Hamilton dan lintasan Euler! Jika ya, berikan contohnya. Jika tidak, berikan argumen mengapa demikian.

a. Graf $G_1$

![Graph G1](/diagrams/dm2-quiz-04-q04-fig1.svg)

b. Graf $G_2$

![Graph G2](/diagrams/dm2-quiz-04-q04-fig2.svg)

c. Graf $G_3$

![Graph G3](/diagrams/dm2-quiz-04-q04-fig3.svg)

## Hint

A Hamilton circuit visits every vertex exactly once and returns to the start, so every vertex has degree 2 inside the circuit and a vertex of degree 1 rules it out. An Euler path uses every edge exactly once, so it can exist only when at most two vertices have odd degree.

## Solution

**a. $G_1$:** it has the Hamilton circuit $a, b, c, d, e, a$. Its degrees are $a: 2$, $b: 4$, $c: 2$, $d: 3$, $e: 3$, so exactly $d$ and $e$ are odd and an Euler path must run between them. One is

$$d, b, a, e, d, c, b, e,$$

which uses the seven edges $db, ba, ae, ed, dc, cb, be$ exactly once.

**b. $G_2$:** it has no Hamilton circuit, because vertex $f$ has degree 1 and a Hamilton circuit would need two edges at $f$. It has no Euler path either: $a, b, c$ have degree 3 and $f$ has degree 1, which makes four odd vertices, while an Euler path allows at most two.

**c. $G_3$:** it has the Hamilton circuit $a, d, g, h, i, f, c, e, b, a$. It has no Euler path, because every vertex except $e$ has odd degree (eight odd vertices in total).

## Rubric Notes

Official solution, Solusi Kuis 4 p. 4, verbatim (math in KaTeX):

a. Graf $G_1$ memiliki sirkuit hamilton, salah satunya pada $a, b, c, d, e, a$. Graf $G_1$ memiliki lintasan euler $d, b, a, e, c, b, e$ seperti berikut

![Euler trail in G1](/diagrams/dm2-quiz-04-q04-fig4.svg)

[Verification Note: the printed path is missing a second visit to $d$. The drawn trail is $d, b, a, e, d, c, b, e$, which is an Euler path of $G_1$ (checked in Python against the edge list).]

b. Graf $G_2$ tidak memiliki sirkuit hamilton. Hal ini karena sebuah graf yang memiliki vertex berderajat satu, pasti tidak memiliki sirkuit hamilton. Pada graph $G_2$, vertex $f$ memiliki derajat 1. Graf $G_2$ tidak memiliki lintasan euler karena ada lebih dari dua vertex yang memiliki derajat ganjil (vertex yang dikotaki merah).

![Odd-degree vertices of G2](/diagrams/dm2-quiz-04-q04-fig5.svg)

c. Graf $G_3$ memiliki sirkuit hamilton, salah satunya pada $a, d, g, h, i, f, c, e, b, a$. Graf $G_3$ tidak memiliki lintasan euler karena ada lebih dari dua vertex yang memiliki derajat ganjil (vertex yang dikotaki merah).

![Odd-degree vertices of G3](/diagrams/dm2-quiz-04-q04-fig6.svg)

The source prints no point weights.
