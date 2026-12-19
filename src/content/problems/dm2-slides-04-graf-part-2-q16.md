---
id: "dm2-slides-04-graf-part-2-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 16
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 37)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide gives no answer for this exercise, so kappa and lambda are derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tuliskan vertex connectivity dan edge connectivity dari graf-graf di atas.

![Empat graf $G_1$ sampai $G_4$](/diagrams/dm2-slides-04-graf-part-2-q16-fig1.svg)

## Hint

Find the smallest vertex set and the smallest edge set whose removal disconnects the graph. The bound $\kappa(G) \le \lambda(G) \le \delta(G)$ narrows the possibilities.

## Solution

- $G_1$: $\kappa(G_1) = 2$, $\lambda(G_1) = 3$. Removing $\{b, f\}$ disconnects the graph, and no single vertex does, so $\kappa = 2$. Removing the three edges at $a$ isolates $a$, so $\lambda \le 3$, and no two edges disconnect it, so $\lambda = 3$. The minimum degree is 3.
- $G_2$: $\kappa(G_2) = \lambda(G_2) = 1$. Vertex $b$ is a cut vertex and edge $(a,b)$ is a cut edge ($a$ has degree 1).
- $G_3$: $\kappa(G_3) = 2$, $\lambda(G_3) = 3$. Removing $\{b, f\}$ disconnects the graph, and removing the three edges at $b$ isolates $b$. The minimum degree is 3.
- $G_4$: $\kappa(G_4) = 1$, $\lambda(G_4) = 2$. Vertex $c$ is a cut vertex, and removing $(a,b)$ and $(b,c)$ isolates $b$. The minimum degree is 2.
