---
id: dm2-slides-04-graf-part-1-q07
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 7
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q07.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 35)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
- The slide shows two matrices, one per vertex ordering, to stress that the ordering is arbitrary.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q07
---

## Problem

Tentukan matriks ketetanggaan untuk graf tidak berarah $G = (V, E)$ dengan:

- $V = \{ a, b, c, d \}$ dan $E = \{ (a, c), (a, d), (b, c), (b, c), (c, c), (b, d) \}$

## Hint

Row and column $i$ index vertex $i$. The entry $a_{ij}$ counts the edges between the two vertices, and a loop contributes two to the diagonal.

## Solution

Take the vertex order $a, b, c, d$. For an undirected graph $a_{ij}$ is the number of edges with endpoints $v_i$ and $v_j$, and a loop adds 2 to $a_{ii}$:

- $(a, c)$ and $(a, d)$ give $a_{ac} = a_{ad} = 1$
- the two parallel edges $(b, c)$ give $a_{bc} = 2$
- the loop $(c, c)$ gives $a_{cc} = 2$
- $(b, d)$ gives $a_{bd} = 1$

$$A_1 = \begin{bmatrix} 0 & 0 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 1 & 2 & 2 & 0 \\ 1 & 1 & 0 & 0 \end{bmatrix}$$

Because the vertex order is arbitrary, any permutation of the rows and columns is also an adjacency matrix. With order $b, c, d, a$ the slide shows

$$A_2 = \begin{bmatrix} 0 & 2 & 1 & 0 \\ 2 & 2 & 0 & 1 \\ 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix}$$

Both matrices are symmetric.