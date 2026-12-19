---
id: "dm2-slides-04-graf-part-2-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 15
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q15.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 36)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints kappa(X) = 2 and lambda(X) = 2, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan vertex-connectivity dari graf X. Tentukan edge-connectivity dari graf X.

![Graf X dengan tujuh verteks](/diagrams/dm2-slides-04-graf-part-2-q15-fig1.svg)

## Hint

The vertex connectivity is the size of the smallest vertex cut, and the edge connectivity is the size of the smallest edge cut. Use $\kappa(G) \le \lambda(G) \le \delta(G)$.

## Solution

From the previous problem, $\{b,g\}$ is a vertex cut of size 2 and $X$ has no cut vertex, so $\kappa(X) = 2$. Also $\{(a,b),(a,g)\}$ is an edge cut of size 2 and $X$ has no cut edge, so $\lambda(X) = 2$.

The bound $\kappa(G) \le \lambda(G) \le \delta(G)$ confirms this: the minimum degree is $\deg(a) = 2$, so both numbers are at most 2, and both are at least 2.

$$\kappa(X) = \lambda(X) = \boxed{2}.$$