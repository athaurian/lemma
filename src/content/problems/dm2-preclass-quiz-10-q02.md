---
id: "dm2-preclass-quiz-10-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "2"
  - "1"
  - "2"
  - "4"
  - "1"
  - "1"
  - "1"
  - "3"
  - "1"
  - "1"
  - "2"
  - "3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (pp. 4-5)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 partially correct (19.33/20.00, overall grade 99.33/100.00)."
  - "The graph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-10-q02-fig1.tex) and compared against 300-600 DPI source crops. Every arc direction was cross-checked against the printed degrees."
  - "The adjacency matrix diagonal is not printed by the review: the attempt entered 2 for d-d and f-f and both were marked wrong. The entry 1, one loop counted once, is an inference recorded in Rubric Notes."
  - "The degree answers were replaced by [Blank] placeholders and the accepted values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Perhatikan graf $G$ berikut.

![Directed multigraph G: a and b joined in both directions, two arcs from b to c, c to d, two arcs from e to d, f to e, f to a, loops at d and f](/diagrams/dm2-preclass-quiz-10-q02-fig1.svg)

Tuliskan **in-degree** dari setiap vertex pada graf $G$.

- in-degree vertex $a$: [Blank]
- in-degree vertex $b$: [Blank]
- in-degree vertex $c$: [Blank]
- in-degree vertex $d$: [Blank]
- in-degree vertex $e$: [Blank]
- in-degree vertex $f$: [Blank]

Tuliskan **out-degree** dari setiap vertex pada graf $G$.

- out-degree vertex $a$: [Blank]
- out-degree vertex $b$: [Blank]
- out-degree vertex $c$: [Blank]
- out-degree vertex $d$: [Blank]
- out-degree vertex $e$: [Blank]
- out-degree vertex $f$: [Blank]

Lengkapi **adjacency matrix** dari *underlying undirected graph* untuk graf $G$.

$$\begin{array}{c|cccccc} & a & b & c & d & e & f \\ \hline a & ? & ? & ? & ? & ? & ? \\ b & ? & ? & ? & ? & ? & ? \\ c & ? & ? & ? & ? & ? & ? \\ d & ? & ? & ? & ? & ? & ? \\ e & ? & ? & ? & ? & ? & ? \\ f & ? & ? & ? & ? & ? & ? \end{array}$$

## Hint

The in-degree of a vertex counts the arcs that end at it and the out-degree counts the arcs that start at it, with a loop counting once for each. The adjacency matrix of the underlying undirected graph records, for every pair of vertices, the number of edges joining them, counting both directions together.

## Solution

**Arc list.** Reading the figure: $a \to b$, $b \to a$, two arcs $b \to c$, $c \to d$, two arcs $e \to d$, $f \to e$, $f \to a$, a loop at $d$ and a loop at $f$. That is 11 arcs.

**Degrees.** Count the arc ends:

| Vertex | In-degree | Out-degree |
| --- | --- | --- |
| $a$ | 2 ($b \to a$, $f \to a$) | 1 ($a \to b$) |
| $b$ | 1 ($a \to b$) | 3 ($b \to a$, two $b \to c$) |
| $c$ | 2 (two $b \to c$) | 1 ($c \to d$) |
| $d$ | 4 ($c \to d$, two $e \to d$, loop) | 1 (loop) |
| $e$ | 1 ($f \to e$) | 2 (two $e \to d$) |
| $f$ | 1 (loop) | 3 (loop, $f \to e$, $f \to a$) |

Both degree sums equal 11, the number of arcs.

**Adjacency matrix.** In the underlying undirected multigraph every arc becomes an undirected edge, and a loop stays a loop at its vertex. Count the edges of each pair:

- $\{a,b\}$: 2 ($a \to b$ and $b \to a$)
- $\{b,c\}$: 2 (two $b \to c$)
- $\{c,d\}$: 1 ($c \to d$)
- $\{d,e\}$: 2 (two $e \to d$)
- $\{e,f\}$: 1 ($f \to e$)
- $\{a,f\}$: 1 ($f \to a$)
- loops at $d$ and at $f$: 1 each

With the vertex order $a, b, c, d, e, f$:

$$\begin{array}{c|cccccc} & a & b & c & d & e & f \\ \hline a & 0 & 2 & 0 & 0 & 0 & 1 \\ b & 2 & 0 & 2 & 0 & 0 & 0 \\ c & 0 & 2 & 0 & 1 & 0 & 0 \\ d & 0 & 0 & 1 & 1 & 2 & 0 \\ e & 0 & 0 & 0 & 2 & 0 & 1 \\ f & 1 & 0 & 0 & 0 & 1 & 1 \end{array}$$

A loop is a single edge whose two ends are the same vertex, so it contributes 1 to the diagonal entry. The attempt entered 2 for $d$-$d$ and $f$-$f$ and the review marked both wrong.

## Rubric Notes

Point weight printed in the source: Question 2, Mark 19.33 out of 20.00 (Partially correct).

Accepted values in the review, in reading order:

| Task | Vertex | Value shown | Mark |
| --- | --- | --- | --- |
| in-degree | $a$ | 2 | correct |
| in-degree | $b$ | 1 | correct |
| in-degree | $c$ | 2 | correct |
| in-degree | $d$ | 4 | correct |
| in-degree | $e$ | 1 | correct |
| in-degree | $f$ | 1 | correct |
| out-degree | $a$ | 1 | correct |
| out-degree | $b$ | 3 | correct |
| out-degree | $c$ | 1 | correct |
| out-degree | $d$ | 1 | correct |
| out-degree | $e$ | 2 | correct |
| out-degree | $f$ | 3 | correct |

Adjacency matrix, attempt entries with the review marks: every entry matches the matrix above except $d$-$d$ and $f$-$f$, which the attempt entered as 2 and the review marked wrong. The review prints no expected value for those two entries. The value 1 follows the edge-count convention and is consistent with 2 being marked wrong.

All degrees and entries were recomputed from the arc list and match the review.
