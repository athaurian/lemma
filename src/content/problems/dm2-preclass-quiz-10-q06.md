---
id: "dm2-preclass-quiz-10-q06"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 10 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-10"
question_number: 6
question_label: "6"
points: 15
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "mcq"
choices:
  - key: "1"
    text: "Tabel vertex-tetangga: $a$: $b, c, e$. $b$: $c, e$. $c$: $b$. $d$: $a, b, c, d$. $e$: $d$."
  - key: "2"
    text: 'Matriks kehadiran (*incidence matrix*), urutan verteks $a$, $b$, $c$, $d$, $e$ dan edge $e_1, \ldots, e_{10}$: $\begin{bmatrix} 1 & 1 & 1 & 0 & 0 & 0 & -1 & 0 & 0 & 0 \\ -1 & 0 & 0 & 1 & 1 & -1 & 0 & -1 & 0 & 0 \\ 0 & -1 & 0 & -1 & 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 1 & 1 & 2 & -1 \\ 0 & 0 & -1 & 0 & -1 & 0 & 0 & 0 & 0 & 1 \end{bmatrix}$'
  - key: "3"
    text: 'Matriks ketetanggaan (*adjacency matrix*), urutan verteks $a$, $b$, $c$, $d$, $e$: $\begin{bmatrix} 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}$'
  - key: "4"
    text: "Gambar graf: ![Directed graph on a, b, c, d, e with edge labels e1 to e10](/diagrams/dm2-preclass-quiz-10-q06-fig1.svg)"
correct_choice: "1"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 10_ Attempt review.pdf (pp. 9-10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 6 correct (15.00/15.00)."
  - "The review prints a note next to the neighbor table: Sebelumnya terdapat kesalahan pada pilihan jawaban. Pilihan ini dianggap benar."
  - "The drawn-graph option is a raster image in the source. It was redrawn as TikZ (pipeline/diagrams_src/dm2-preclass-quiz-10-q06-fig1.tex) and compared against a 600 DPI source crop."
  - "Matrices are math outlines in the source and were transcribed from 600 DPI region renders."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Manakah di antara representasi graf berikut ini yang merepresentasikan **graf berarah** yang berbeda dari ketiga representasi graf lainnya?

Select one:

1. Tabel vertex-tetangga.

| Vertex | Vertex tetangga |
| --- | --- |
| $a$ | $b$, $c$, $e$ |
| $b$ | $c$, $e$ |
| $c$ | $b$ |
| $d$ | $a$, $b$, $c$, $d$ |
| $e$ | $d$ |

2. Matriks kehadiran (*incidence matrix*) dengan urutan verteks $a$, $b$, $c$, $d$, $e$ dan urutan edge $e_1$, $e_2$, $e_3$, $e_4$, $e_5$, $e_6$, $e_7$, $e_8$, $e_9$, $e_{10}$.

$$\begin{bmatrix} 1 & 1 & 1 & 0 & 0 & 0 & -1 & 0 & 0 & 0 \\ -1 & 0 & 0 & 1 & 1 & -1 & 0 & -1 & 0 & 0 \\ 0 & -1 & 0 & -1 & 0 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 & 1 & 1 & 2 & -1 \\ 0 & 0 & -1 & 0 & -1 & 0 & 0 & 0 & 0 & 1 \end{bmatrix}$$

3. Matriks ketetanggaan (*adjacency matrix*) dengan urutan verteks: $a$, $b$, $c$, $d$, $e$.

$$\begin{bmatrix} 0 & 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 & 1 \\ 0 & 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 0 \end{bmatrix}$$

4. Gambar graf berikut.

![Directed graph on a, b, c, d, e with edge labels e1 to e10](/diagrams/dm2-preclass-quiz-10-q06-fig1.svg)

## Hint

Turn each representation into an arc list. A 1 in row $i$ and column $j$ of the adjacency matrix is an arc $i \to j$, and a column of the incidence matrix has a 1 at the tail and a $-1$ at the head of one edge.

## Solution

**Option 3, adjacency matrix.** Reading the ones row by row with vertex order $a, b, c, d, e$:

$$a \to b, a \to c, a \to e, \quad b \to c, b \to e, \quad c \to b, \quad d \to a, d \to b, d \to d, \quad e \to d.$$

**Option 2, incidence matrix.** In each column the 1 marks the tail and the $-1$ marks the head, which gives the arcs $a \to b$ ($e_1$), $a \to c$ ($e_2$), $a \to e$ ($e_3$), $b \to c$ ($e_4$), $b \to e$ ($e_5$), $c \to b$ ($e_6$), $d \to a$ ($e_7$), $d \to b$ ($e_8$), a loop at $d$ ($e_9$), and $e \to d$ ($e_{10}$). This is the same arc list as option 3.

**Option 4, drawing.** The labeled arcs give $a \to b$, $a \to c$, $a \to e$, $b \to c$, $b \to e$, $c \to b$, $d \to a$, $d \to b$, a loop at $d$ and $e \to d$, the same arc list as options 2 and 3.

**Option 1, neighbor table.** It agrees with the other three except at $d$: the table lists $c$ among the neighbors of $d$, but options 2, 3 and 4 contain no arc $d \to c$. It differs from them only at $d$, which makes it the one representation that differs, and the answer is option 1.

## Rubric Notes

Point weight printed in the source: Question 6, Mark 15.00 out of 15.00 (Correct).

Official correct answer (marked with a check in the review): the neighbor table, option 1, with the review note "Sebelumnya terdapat kesalahan pada pilihan jawaban. Pilihan ini dianggap benar."

All four representations were decoded with Python, and the table is the only one that differs.
