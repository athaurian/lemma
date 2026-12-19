---
id: "dm2-slides-04-graf-part-2-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 9
question_label: "Contoh Soal 3"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The graph is fully specified by its vertex and edge sets on the slide, so the illustrative figure is not embedded."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Buktikan bahwa graf berarah $G = (V, E)$ dengan $V = \{a, b, c, d, e\}$ dan $E = \{(b, a), (b, c), (b, d), (c, d), (d, e), (e, a)\}$ adalah tidak terhubung kuat tetapi terhubung.

## Hint

Look for a vertex with no outgoing edge for the negative part, then ignore the orientations for the positive part.

## Solution

**Not strongly connected.** The vertex $a$ has in-degree 2 and out-degree 0, so there is no path from $a$ to $b$. Hence it is not the case that every ordered pair is joined in both directions.

**Weakly connected.** Ignore the orientations. The underlying graph has edges $a-b$, $b-c$, $b-d$, $c-d$, $d-e$, $e-a$, which connect all five vertices.

The slide's matrix method reaches the same conclusion. With vertex order $a,b,c,d,e$,

$$M_G = \begin{bmatrix} 0 & 1 & 0 & 0 & 1 \\ 1 & 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 & 0 \end{bmatrix}, \qquad M_G^2 = \begin{bmatrix} 2 & 0 & 1 & 2 & 0 \\ 0 & 3 & 1 & 1 & 2 \\ 1 & 1 & 2 & 1 & 1 \\ 2 & 1 & 1 & 3 & 0 \\ 0 & 2 & 1 & 0 & 2 \end{bmatrix}.$$

Every pair $i \neq j$ has $(M_G)_{ij} \neq 0$ or $(M_G^2)_{ij} \neq 0$, so between every pair there is a path of length 1 (12 such walks) or length 2 (30 such walks) in the underlying undirected graph.
