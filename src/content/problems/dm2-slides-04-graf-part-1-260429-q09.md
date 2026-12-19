---
id: dm2-slides-04-graf-part-1-260429-q09
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 9
question_label: Latihan
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q09.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 37)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide exercise without a printed answer. The deck prints no academic year, term, or point weights.
- The deck's loop convention is followed, so the two loops at d add 2 in total to the undirected diagonal.
duplicate_of: dm2-slides-04-graf-part-1-q09
also_appeared_in:
- dm2-slides-04-graf-part-1-q09
---

## Problem

Tentukan matriks ketetanggaan untuk sebuah graf $G = (V, E)$ dengan

- $V = \{ a, b, c, d, e \}$
- $E = \{ (a, b), (a, b), (a, c), (a, d), (a, d), (b, c), (b, d), (b, d), (c, d), (c, e), (d, d), (d, d) \}$

Pandang graf pada soal di atas sebagai

- graf berarah
- graf tidak berarah

## Hint

Write the edge list twice, once as arrows and once as undirected connections. The deck counts a loop once in the adjacency matrix, so a loop contributes 1 on the diagonal in both readings.

## Solution

Use the vertex order $a, b, c, d, e$.

As a directed graph each tuple $(u, v)$ is an arrow $u \to v$, so $a_{ij}$ counts the arrows from $v_i$ to $v_j$:

$$A = \begin{bmatrix} 0 & 2 & 1 & 2 & 0 \\ 0 & 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

The entries sum to $12 = |E|$.

As an undirected graph $a_{ij}$ counts the edges between $v_i$ and $v_j$, with each loop counted once as in the deck's definition:

$$U = \begin{bmatrix} 0 & 2 & 1 & 2 & 0 \\ 2 & 0 & 1 & 2 & 0 \\ 1 & 1 & 0 & 1 & 1 \\ 2 & 2 & 1 & 2 & 0 \\ 0 & 0 & 1 & 0 & 0 \end{bmatrix}$$

$U$ is symmetric and its entries sum to $22$, which is $2 \cdot 10$ from the ten non-loop edges plus $2$ from the two loops. If loops are counted at both endpoints, the $d,d$ entry is $4$ instead of $2$ and the sum is $24 = 2 \cdot 12$.