---
id: dm2-slides-04-graf-part-1-260429-q07
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 7
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q07.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 35)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
- The deck's adjacency-matrix definition counts a loop once, and the printed matrix has a_{cc} = 1.
- The slide shows two matrices, one per vertex ordering, to stress that the ordering is arbitrary.
duplicate_of: dm2-slides-04-graf-part-1-q07
also_appeared_in:
- dm2-slides-04-graf-part-1-q07
---

## Problem

Tentukan matriks ketetanggaan untuk graf tidak berarah $G = (V, E)$ dengan:

- $V = \{ a, b, c, d \}$ dan $E = \{ (a, c), (a, d), (b, c), (b, c), (c, c), (b, d) \}$

## Hint

Label the rows and columns by the vertices. The entry $a_{ij}$ counts the edges with endpoints $v_i$ and $v_j$, and the diagonal holds the loops.

## Solution

Take the vertex order $a, b, c, d$. The entry $a_{ij}$ is the number of edges whose endpoints are $v_i$ and $v_j$:

- $(a, c)$ and $(a, d)$ give $a_{ac} = a_{ad} = 1$
- the two parallel edges $(b, c)$ give $a_{bc} = 2$
- the loop $(c, c)$ gives $a_{cc} = 1$
- $(b, d)$ gives $a_{bd} = 1$

$$A_1 = \begin{bmatrix} 0 & 0 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 1 & 2 & 1 & 0 \\ 1 & 1 & 0 & 0 \end{bmatrix}$$

The slide counts a loop as one edge in the adjacency matrix, so $a_{cc} = 1$. Some textbooks count a loop at both endpoints and would write $2$ there.

The vertex order is arbitrary, so any permutation of the rows and columns is also an adjacency matrix. With order $b, c, d, a$ the slide shows

$$A_2 = \begin{bmatrix} 0 & 2 & 1 & 0 \\ 2 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix}$$

Both matrices are symmetric.