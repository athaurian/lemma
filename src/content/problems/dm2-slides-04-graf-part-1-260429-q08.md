---
id: "dm2-slides-04-graf-part-1-260429-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 1)"
paper_slug: "dm2-slides-04-graf-part-1-260429"
question_number: 8
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-1-260429-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights."
  - "The slide calls the directed adjacency matrix 'matriks ikatan'."
---

## Problem

Tentukan matriks ketetanggaan untuk graf berarah $G^* = (V, E)$ dengan:

- $V = \{ a, b, c, d \}$ dan $E = \{ (a, c), (a, d), (b, c), (b, c), (c, c), (b, d) \}$

## Hint

For a directed graph the entry $a_{ij}$ counts the edges that start at $v_i$ and end at $v_j$.

## Solution

With vertex order $a, b, c, d$, the entry $a_{ij}$ is the number of edges with initial vertex $v_i$ and terminal vertex $v_j$:

- $(a, c)$ and $(a, d)$ give $a_{ac} = a_{ad} = 1$
- the two parallel edges $(b, c)$ give $a_{bc} = 2$
- the loop $(c, c)$ gives $a_{cc} = 1$
- $(b, d)$ gives $a_{bd} = 1$

$$A = \begin{bmatrix} 0 & 0 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

Unlike the undirected case this matrix is not symmetric, because $a \to c$ is an edge while $c \to a$ is not. A directed loop counts once, not twice. The slide calls this directed adjacency matrix "matriks ikatan", a name the deck otherwise uses for the incidence matrix.