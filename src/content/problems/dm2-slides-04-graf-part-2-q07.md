---
id: "dm2-slides-04-graf-part-2-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 7
question_label: "Contoh Soal 1"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The graph is fully specified by its vertex and edge sets on the slide, so the illustrative figure is not embedded."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Buktikan bahwa graf tak berarah $G = (V, E)$ dengan $V = \{a, b, c, d\}$ dan $E = \{(a, b), (b, c), (b, d), (c, d)\}$ adalah terhubung.

## Hint

Exhibit a path between every pair of distinct vertices, or show that the adjacency matrix has no zero entry off the diagonal in $M + M^2$.

## Solution

**Direct proof (Cara 1).** For every pair of distinct vertices there is a path:

- length 1 from $a$ to $b$: $\langle a, b \rangle$
- length 2 from $a$ to $c$: $\langle a, b, c \rangle$
- length 2 from $a$ to $d$: $\langle a, b, d \rangle$
- length 1 from $b$ to $c$: $\langle b, c \rangle$
- length 1 from $b$ to $d$: $\langle b, d \rangle$
- length 1 from $c$ to $d$: $\langle c, d \rangle$

The pairs are symmetric, so every pair is joined by a path and $G$ is connected.

**Matrix check (Cara 2).** With vertex order $a,b,c,d$,

$$M_G = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 1 & 1 \\ 0 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 \end{bmatrix}, \qquad M_G^2 = \begin{bmatrix} 1 & 0 & 1 & 1 \\ 0 & 3 & 1 & 1 \\ 1 & 1 & 2 & 1 \\ 1 & 1 & 1 & 2 \end{bmatrix}.$$

For every $i \neq j$, $(M_G)_{ij} \neq 0$ or $(M_G^2)_{ij} \neq 0$, which means that between every pair of vertices there is a path of length 1 or 2. Concretely, there are 8 walks of length 1 and 18 walks of length 2, as the slide states.
