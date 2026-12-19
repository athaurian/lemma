---
id: "dm2-slides-04-graf-part-2-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 10
question_label: "Contoh Soal 4"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 26)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The graph is fully specified by its vertex and edge sets on the slide, so the illustrative figure is not embedded."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Buktikan bahwa graf $G = (V, E)$ dengan $V = \{a, b, c, d, e, f\}$ dan $E = \{(a, c), (b, c), (d, f), (f, e)\}$ tidak terhubung.

## Hint

Find two vertices with no path between them, or exhibit two vertex sets with no edge between them.

## Solution

**Cara 1 (components).** The edges split the vertex set into two components: $\{a, b, c\}$ (joined by $a-c$ and $b-c$) and $\{d, e, f\}$ (joined by $d-f$ and $f-e$). Since there is more than one component, $G$ is not connected.

**Cara 2 (counterexample).** There is no path from $a$ to $d$: any path starting at $a$ stays inside $\{a, b, c\}$.

**Cara 3 (block matrix).** With vertex order $a, b, c, d, e, f$,

$$M_G = \begin{bmatrix} 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 1 & 1 & 0 \end{bmatrix} = \begin{bmatrix} B_{11} & B_{12} \\ B_{21} & B_{22} \end{bmatrix}.$$

After grouping the two components, $B_{12}$ and $B_{21}$ are zero matrices, and every power $M_G^r$ keeps the same block structure with a zero block. A nonzero entry can never appear between a vertex of $\{a,b,c\}$ and a vertex of $\{d,e,f\}$, which again shows that the graph is disconnected.