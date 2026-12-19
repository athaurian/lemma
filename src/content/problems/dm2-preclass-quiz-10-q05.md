---
id: "dm2-preclass-quiz-10-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: 'Matriks ketetanggaan (*adjacency matrix*), urutan verteks $a$, $b$, $c$, $d$, $e$: $\begin{bmatrix} 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 & 0 \\ 1 & 1 & 0 & 1 & 1 \\ 1 & 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}$'
  - key: "2"
    text: "Tabel vertex-tetangga: $a$: $c, d, e$. $b$: $c, d$. $c$: $a, b, d, e$. $d$: $a, b, c, e$. $e$: $a, c, d$."
  - key: "3"
    text: "Gambar graf: ![Undirected graph on a, b, c, d, e with edge labels e1 to e8](/diagrams/dm2-preclass-quiz-10-q05-fig1.svg)"
  - key: "4"
    text: 'Matriks kehadiran (*incidence matrix*), urutan verteks $a$, $b$, $c$, $d$, $e$ dan edge $e_1, \ldots, e_8$: $\begin{bmatrix} 1 & 1 & 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 0 & 0 & 1 & 1 \end{bmatrix}$'
correct_choice: "3"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (pp. 7-8)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (15.00/15.00)."
  - "The drawn-graph option is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-10-q05-fig1.tex) and compared against a 600 DPI source crop. The edge labels were read from the crop."
  - "Matrices and tables are math outlines in the source and were transcribed from 400-600 DPI region renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Manakah di antara representasi graf berikut ini yang merepresentasikan **graf tidak berarah** yang berbeda dari ketiga representasi graf lainnya?

Select one:

1. Matriks ketetanggaan (*adjacency matrix*) dengan urutan verteks: $a$, $b$, $c$, $d$, $e$.

$$\begin{bmatrix} 0 & 0 & 1 & 1 & 1 \\ 0 & 0 & 1 & 1 & 0 \\ 1 & 1 & 0 & 1 & 1 \\ 1 & 1 & 1 & 0 & 1 \\ 1 & 0 & 1 & 1 & 0 \end{bmatrix}$$

2. Tabel vertex-tetangga.

| Vertex | Vertex tetangga |
| --- | --- |
| $a$ | $c$, $d$, $e$ |
| $b$ | $c$, $d$ |
| $c$ | $a$, $b$, $d$, $e$ |
| $d$ | $a$, $b$, $c$, $e$ |
| $e$ | $a$, $c$, $d$ |

3. Gambar graf berikut.

![Undirected graph on a, b, c, d, e with edge labels e1 to e8](/diagrams/dm2-preclass-quiz-10-q05-fig1.svg)

4. Matriks kehadiran (*incidence matrix*) dengan urutan verteks $a$, $b$, $c$, $d$, $e$ dan urutan edge $e_1$, $e_2$, $e_3$, $e_4$, $e_5$, $e_6$, $e_7$, $e_8$.

$$\begin{bmatrix} 1 & 1 & 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 & 0 & 0 & 0 \\ 1 & 0 & 0 & 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 0 & 0 & 1 & 1 \end{bmatrix}$$

## Hint

Convert every representation to the same form, the neighbor set of each vertex, and compare the five sets. The adjacency matrix row $i$ lists the neighbors of vertex $i$, a column of the incidence matrix gives the two endpoints of one edge, and the drawing is read edge by edge.

## Solution

**Option 1, adjacency matrix.** Row $a$ is $(0,0,1,1,1)$, row $b$ is $(0,0,1,1,0)$, row $c$ is $(1,1,0,1,1)$, row $d$ is $(1,1,1,0,1)$, row $e$ is $(1,0,1,1,0)$, so

$$a: \{c,d,e\}, \quad b: \{c,d\}, \quad c: \{a,b,d,e\}, \quad d: \{a,b,c,e\}, \quad e: \{a,c,d\}.$$

**Option 2, neighbor table.** This is exactly the same list.

**Option 4, incidence matrix.** Column $e_1$ has ones in rows $a$ and $c$, column $e_2$ in $a$ and $d$, $e_3$ in $a$ and $e$, $e_4$ in $b$ and $c$, $e_5$ in $b$ and $d$, $e_6$ in $c$ and $d$, $e_7$ in $c$ and $e$, $e_8$ in $d$ and $e$. The neighbor sets are again the same, for example $b$ is joined to $c$ and $d$.

**Option 3, drawing.** The labeled edges give $ae$, $be$, $ad$, $ce$, $ac$, $bc$, $de$, $cd$, so

$$a: \{c,d,e\}, \quad b: \{c,e\}, \quad c: \{a,b,d,e\}, \quad d: \{a,c,e\}, \quad e: \{a,b,c,d\}.$$

The drawing has the edge $be$ where the other three have $bd$, and the neighbor sets of $b$, $d$ and $e$ differ from theirs. Options 1, 2 and 4 describe one graph, and the drawing describes a different one, so the answer is option 3.

## Rubric Notes

Point weight printed in the source: Question 5, Mark 15.00 out of 15.00 (Correct).

Official correct answer (marked with a check in the review): the drawn graph, option 3.

All four representations were decoded into neighbor sets and compared with Python, and the drawing is the only one that differs.
