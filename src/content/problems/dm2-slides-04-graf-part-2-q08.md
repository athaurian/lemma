---
id: "dm2-slides-04-graf-part-2-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 8
question_label: "Contoh Soal 2"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The graph is fully specified by its vertex and edge sets on the slide, so the illustrative figure is not embedded."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Buktikan bahwa graf berarah $G = (V, E)$ dengan $V = \{a, b, c, d, e\}$ dan $E = \{(a, b), (b, c), (b, d), (c, d), (d, e), (e, a)\}$ adalah terhubung kuat.

## Hint

Find a directed cycle that contains every vertex, then walk along it.

## Solution

The edges $a \to b$, $b \to c$, $c \to d$, $d \to e$, $e \to a$ form a directed cycle through all five vertices. From any vertex one can follow this cycle to reach every other vertex, then continue around it to return. Hence for every ordered pair $u, v$ there is a path from $u$ to $v$ and a path from $v$ to $u$, so $G$ is strongly connected.

The slide lists explicit witnesses: $a \to b$ (length 1), $a \to b \to c$ (2), $a \to b \to d$ (2), $a \to b \to c \to d \to e$ (4), and, for the return direction, $e \to a \to b \to c$ (3) and $e \to a \to b \to c \to d$ (4).
