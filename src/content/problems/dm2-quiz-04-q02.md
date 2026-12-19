---
id: "dm2-quiz-04-q02"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "quiz"
assessment_title: "Kuis 4 Matematika Diskret 2 - Graphs"
paper_slug: "dm2-quiz-04"
question_number: 2
question_label: "2"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 2)"
rubric_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/Kuis/Solusi Kuis 4.pdf (p. 2)"
has_diagram: true
has_illegible: false
audit_notes:
  - "Rubric-only unit: only the solution sheet is archived, so the statement is recovered from the text it restates on page 2."
  - "The digraph is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-quiz-04-q02-fig1.tex) and compared against the source render."
  - "Academic year and term are inferred from the printed date (Rabu, 24 Mei 2023) as 2022/2023 Even."
---

## Problem

2. Buatlah incidence matrix (diurutkan dalam alfabet) dari graf berikut serta jelaskan graf di bawah ini terhubung kuat (strongly connected) atau terhubung saja (weakly connected).

![Directed graph on vertices A to E with edges f1 to f12](/diagrams/dm2-quiz-04-q02-fig1.svg)

## Hint

List the vertices alphabetically as rows and the edges alphabetically as columns. A non-loop column of an incidence matrix of a digraph has one $+1$ and one $-1$, and a loop contributes $2$ at its vertex. A digraph is strongly connected when every vertex reaches every other vertex along directed paths.

## Solution

With rows $A, B, C, D, E$ and columns $f1, \dots, f12$, each column records the endpoints of one edge: one $+1$ and one $-1$ for a directed edge, and $2$ at the vertex for a loop. The resulting incidence matrix is

| | f1 | f2 | f3 | f4 | f5 | f6 | f7 | f8 | f9 | f10 | f11 | f12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 1 | 0 | 0 | 0 | 0 | -1 | 2 | 1 | 0 | 0 | 0 | 0 |
| B | 0 | 0 | 0 | 0 | -1 | 1 | 0 | 0 | -1 | 1 | 0 | 0 |
| C | -1 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | -1 | 1 | 0 |
| D | 0 | -1 | 2 | 1 | 0 | 0 | 0 | -1 | 1 | 0 | 0 | 0 |
| E | 0 | 0 | 0 | -1 | 1 | 0 | 0 | 0 | 0 | 0 | -1 | 2 |

Two consistency checks: every non-loop column sums to $0$, and the loop columns $f3$, $f7$, $f12$ sum to $2$, so the loops occur at $D$, $A$ and $E$.

For connectivity, read $+1$ as the tail and $-1$ as the head of each edge (the opposite convention only reverses every arrow). A search from each vertex then reaches all five vertices, so the graph is strongly connected, not just weakly connected. The underlying undirected graph is connected as well.

## Rubric Notes

Official answer, Solusi Kuis 4 p. 2, verbatim:

The incidence matrix printed in the sheet is the table above, entry for entry, under the heading "Incidence Matrix".

Graf tersebut termasuk terhubung kuat (strongly connected). Dikarenakan ada jalur dari tiap pasangan vertex, serta berlaku sebaliknya.

The source prints no point weights. The matrix was re-checked with Python: the column sums check out and both orientations of the connectivity claim give a strongly connected digraph.
