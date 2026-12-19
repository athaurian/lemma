---
id: dm2-slides-04-graf-part-1-q09
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 9
question_label: Latihan
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q09.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 37)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide exercise without a printed answer. The deck prints no academic year, term, or point weights.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q09
---

## Problem

Tentukan matriks ketetanggaan untuk sebuah graf $G = (V, E)$ dengan

- $V = \{ a, b, c, d, e \}$
- $E = \{ (a, b), (a, b), (a, c), (a, d), (a, d), (b, c), (b, d), (b, d), (c, d), (c, e), (d, d), (d, d) \}$

Pandang graf pada soal di atas sebagai

- graf berarah
- graf tidak berarah

## Hint

Write the same edge list twice, once as arrows and once as undirected connections, and remember that a loop contributes 1 in the directed matrix but 2 in the undirected one.

## Solution

Use the vertex order $a, b, c, d, e$.

As a directed graph, each tuple $(u, v)$ is an arrow $u \to v$, so $a_{ij}$ counts the arrows from $v_i$ to $v_j$ and each loop counts once:

$$A = \begin{bmatrix} 0 & 2 & 1 & 2 & 0 \\ 0 & 0 & 1 & 2 & 0 \\ 0 & 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

The entries sum to $12 = |E|$.

As an undirected graph, $a_{ij}$ counts the edges between $v_i$ and $v_j$ and each loop counts twice:

$$U = \begin{bmatrix} 0 & 2 & 1 & 2 & 0 \\ 2 & 0 & 1 & 2 & 0 \\ 1 & 1 & 0 & 1 & 1 \\ 2 & 2 & 1 & 4 & 0 \\ 0 & 0 & 1 & 0 & 0 \end{bmatrix}$$

$U$ is symmetric and its entries sum to $24 = 2 \cdot 12$.