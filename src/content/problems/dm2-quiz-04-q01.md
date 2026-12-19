---
id: "dm2-quiz-04-q01"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Matematika Diskret 2 - Graphs"
paper_slug: "dm2-quiz-04"
question_number: 1
question_label: "1"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 1)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 1)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: only the solution sheet is archived, so the statement is recovered from the text it restates on page 1."
  - "The graphs are raster images in the source. They were redrawn as TikZ (pipeline/diagrams_src/dm2-quiz-04-q01-fig1.tex to -fig3.tex) and compared against the source renders."
  - "The sheet's part-b computation is an image of the matrix product A · A = A^2. It is transcribed in the Rubric Notes and every entry was re-derived in Python."
  - "Academic year and term are inferred from the printed date (Rabu, 24 Mei 2023) as 2022/2023 Even."
---

## Problem

1. Diberikan dua graf sederhana di bawah.

![Graph G1](/diagrams/dm2-quiz-04-q01-fig1.svg)

Graf $G_1$

![Graph G2](/diagrams/dm2-quiz-04-q01-fig2.svg)

Graf $G_2$

a. Gambarkan $G_3$ sebagai union dari graf $G_1$ dan $G_2$ !

b. Tentukan banyaknya lintasan sepanjang 2 pada graf $G_3$. Jelaskan!

## Hint

The union keeps every vertex and every edge of the two graphs. Group the length-2 paths by their middle vertex: each one uses two distinct edges at that vertex.

## Solution

**a.** The union $G_3 = G_1 \cup G_2$ has vertex set $V(G_1) \cup V(G_2) = \{a, b, c, d, e, f\}$ and edge set $E(G_1) \cup E(G_2)$. Both graphs are simple, so an edge shared by both is kept only once. $G_1$ has the edges $ab, bc, ad, be, de, ec$ and $G_2$ has $ab, bc, bd, bf, cf$, so $G_3$ has 9 edges: $ab, bc, ad, be, de, ec, bd, bf, cf$. The official union drawing is in the rubric notes.

**b.** Order the vertices $a, b, c, d, e, f$ and let $A$ be the adjacency matrix of $G_3$. A length-2 walk $v_0 v_1 v_2$ is counted by the entry $(A^2)_{v_0 v_2}$, so the total number of walks of length 2 is the sum of all entries of $A^2$. The degrees of $G_3$ are

$$d = (2, 5, 3, 3, 3, 2),$$

the diagonal of $A^2$ is exactly $d$, and

$$\sum_{i,j} (A^2)_{ij} = \sum_{v} d(v)^2 = 4 + 25 + 9 + 9 + 9 + 4 = 60,$$

which matches the official answer. This counts every walk, including the immediate backtracks $v_0 v_1 v_0$. If a path must have distinct endpoints, the count is $\sum_v d(v)(d(v)-1) = 42$, which is $60$ minus the $2 \cdot 9 = 18$ backtracks.

## Rubric Notes

Official solution, Solusi Kuis 4 p. 1, verbatim:

a. Union dari graf $G_1$ dan $G_2$

![Union of G1 and G2](/diagrams/dm2-quiz-04-q01-fig3.svg)

b. Lintasan sepanjang 2 pada graf $G_3$ ada sebanyak 60 lintasan.

The sheet's accompanying computation image, transcribed (vertices in the order $a, b, c, d, e, f$):

$$\begin{pmatrix} 0 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \end{pmatrix} \cdot \begin{pmatrix} 0 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 & 1 \\ 1 & 1 & 0 & 0 & 1 & 0 \\ 0 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 0 & 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 & 1 & 1 & 2 & 1 \\ 1 & 5 & 2 & 2 & 2 & 1 \\ 1 & 2 & 3 & 2 & 1 & 1 \\ 1 & 2 & 2 & 3 & 1 & 1 \\ 2 & 2 & 1 & 1 & 3 & 2 \\ 1 & 1 & 1 & 1 & 2 & 2 \end{pmatrix}$$

Re-checked with Python: the product matches the printed matrix, its total is 60, and the non-backtracking count is 42.

The source prints no point weights.
