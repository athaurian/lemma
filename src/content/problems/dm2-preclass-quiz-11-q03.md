---
id: "dm2-preclass-quiz-11-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 11 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-11"
question_number: 3
question_label: "3"
points: 17
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 11_ Attempt review.pdf (pp. 7-9)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 correct (17.00/17.00, overall grade 100.00/100.00). Each neighbor item prints Mark 1.00 out of 1.00."
  - "The math is drawn as vector outlines rather than text, so every formula was read from 150-600 DPI page renders, cross-checked against the PDF structure tree alt text and the span dump."
  - "The filled-in values belong to the recorded attempt. They are left out of the statement and recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui $G = (V, E)$ merupakan **graf sederhana** dan **tak berarah** dengan $V = \{a, b, c, d, e, f\}$. Matriks $M$ merepresentasikan matriks ketetanggaan (adjacency matrix) graf $G$.

Berikut adalah representasi $M^2$ dari graf $G$ (urutan vertex sesuai urutan pada $V$).

$$
M^2 = \begin{bmatrix}
3 & 0 & 1 & 0 & 1 & 0 \\
0 & 2 & 1 & 1 & 0 & 1 \\
1 & 1 & 2 & 0 & 0 & 0 \\
0 & 1 & 0 & 2 & 1 & 1 \\
1 & 0 & 0 & 1 & 2 & 0 \\
0 & 1 & 0 & 1 & 0 & 1
\end{bmatrix}
$$

Tentukan derajat dari

- vertex $a$: $\square$
- vertex $b$: $\square$
- vertex $c$: $\square$
- vertex $d$: $\square$
- vertex $e$: $\square$
- vertex $f$: $\square$

Tentukan semua tetangga dari vertex berikut.

- vertex $a$: $b$, $c$, $d$, $e$, $f$
- vertex $b$: $a$, $c$, $d$, $e$, $f$
- vertex $c$: $a$, $b$, $d$, $e$, $f$
- vertex $d$: $a$, $b$, $c$, $e$, $f$
- vertex $e$: $a$, $b$, $c$, $d$, $f$
- vertex $f$: $a$, $b$, $c$, $d$, $e$

Tentukan nilai dari

- Vertex connectivity graf $G$: $\square$
- Edge connectivity graf $G$: $\square$

## Hint

For a simple undirected graph the diagonal entry $(M^2)_{ii}$ is the degree of vertex $i$, and the off-diagonal entry $(M^2)_{ij}$ counts the common neighbors of $i$ and $j$. Recover the edges from the degrees and check them against every entry.

## Solution

Degrees. The diagonal of $M^2$ gives $\deg(a) = 3$, $\deg(b) = \deg(c) = \deg(d) = \deg(e) = 2$ and $\deg(f) = 1$. The degrees sum to $12$, so the graph has $6$ edges.

Recovering the edges. Since $f$ has degree $1$, it has a single neighbor. The off-diagonal entries restrict the possibilities, and the unique simple graph with these degrees whose square is the printed matrix is

$$ab,\quad ad,\quad af,\quad be,\quad cd,\quad ce.$$

Checking a few entries: $(M^2)_{ac} = 1$ because $a$ and $c$ share the neighbor $d$, $(M^2)_{ae} = 1$ because they share $b$, and $(M^2)_{bf} = 1$ because they share $a$. Every other entry agrees as well.

Neighbors. From the edge list, $N(a) = \{b, d, f\}$, $N(b) = \{a, e\}$, $N(c) = \{d, e\}$, $N(d) = \{a, c\}$, $N(e) = \{b, c\}$ and $N(f) = \{a\}$.

Vertex connectivity. Removing $a$ isolates $f$, so there is a cut vertex and the vertex connectivity is $1$.

Edge connectivity. The edge $af$ is a bridge, so the edge connectivity is $1$.

## Rubric Notes

Point weight printed in the source: Question 3, Mark 17.00 out of 17.00 (Correct).

Official correct answers (verbatim from the review):

- Derajat: $a = 3$, $b = 2$, $c = 2$, $d = 2$, $e = 2$, $f = 1$.
- Tetangga $a$: $b$, $d$, $f$.
- Tetangga $b$: $a$, $e$.
- Tetangga $c$: $d$, $e$.
- Tetangga $d$: $a$, $c$.
- Tetangga $e$: $b$, $c$.
- Tetangga $f$: $a$.
- Vertex connectivity: $1$.
- Edge connectivity: $1$.
