---
id: "dm2-slides-04-graf-part-2-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 6
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 13)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide gives no answer for this exercise, so the counts are derived here with the matrix-power method from p. 9."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan jumlah lintasan dan sirkuit dengan panjang 3 pada graf-graf berikut:

![Dua graf: a) tak berarah, b) berarah](/diagrams/dm2-slides-04-graf-part-2-q06-fig1.svg)

## Hint

Use the theorem from the deck: walks of length $r$ from $v_i$ to $v_j$ are counted by the entries of $A^r$. Sum all entries for the paths, and take the trace for the circuits.

## Solution

**(a) Undirected graph** with vertices $a,b,c,d,e$ and edges $ad, ae, bd, be, bc, ce$:

$$A = \begin{bmatrix} 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 & 1 \\ 1 & 1 & 0 & 0 & 0 \\ 1 & 1 & 1 & 0 & 0 \end{bmatrix}, \qquad A^3 = \begin{bmatrix} 0 & 1 & 2 & 4 & 5 \\ 1 & 2 & 4 & 5 & 6 \\ 2 & 4 & 2 & 2 & 4 \\ 4 & 5 & 2 & 0 & 1 \\ 5 & 6 & 4 & 1 & 2 \end{bmatrix}.$$

The sum of all entries is $74$, so there are $\boxed{74}$ walks of length 3. The trace is $0+2+2+0+2 = 6$, so there are $\boxed{6}$ closed walks of length 3. These are exactly the triangle $b-c-e$ traversed in its two orientations from each of its three starting vertices.

**(b) Directed graph** with edges $b\to a$, $a\to e$, $a\to d$, $b\to d$, $e\to b$, $e\to d$, $b\to c$, $d\to c$:

$$A = \begin{bmatrix} 0 & 0 & 0 & 1 & 1 \\ 1 & 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 1 & 0 \end{bmatrix}, \qquad A^3 = \begin{bmatrix} 1 & 0 & 2 & 1 & 0 \\ 0 & 1 & 1 & 1 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 1 & 1 & 1 \end{bmatrix}.$$

The sum of all entries is $10$, so there are $\boxed{10}$ directed walks of length 3. The trace is $1+1+0+0+1 = 3$, so there are $\boxed{3}$ closed walks of length 3, all rotations of the directed triangle $a \to e \to b \to a$.
