---
id: "dm2-slides-04-graf-part-3-20221206-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 3)"
paper_slug: "dm2-slides-04-graf-part-3-20221206"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-3-20221206-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 3) 20221206.pdf (p. 6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worked example spans slides 6-8: the question is on slide 6, the degree check on slide 7 and the isomorphism check on slide 8."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Apakah dua graf $G = (V, E)$ dan $H = (W, F)$ isomorf apabila:

- $V = \{ v_1, v_2, v_3, v_4, v_5, \}$
- $E = \{ (v_1, v_2), (v_2, v_3), (v_3, v_4), (v_4, v_1), (v_1, v_5) \}$
- $W = \{ w_1, w_2, w_3, w_4, w_5, \}$
- $F = \{ (w_1, w_3), (w_1, w_4), (w_2, w_5), (w_4, w_2), (w_5, w_1) \}$

## Hint

An isomorphism preserves degrees, so compare the degree of every vertex first. Then test a candidate bijection against the edge lists.

## Solution

Both graphs have $5$ vertices and $5$ edges. Their degrees are:

- $G$: $\deg(v_1) = 3$, $\deg(v_2) = 2$, $\deg(v_3) = 2$, $\deg(v_4) = 2$, $\deg(v_5) = 1$.
- $H$: $\deg(w_1) = 3$, $\deg(w_2) = 2$, $\deg(w_3) = 1$, $\deg(w_4) = 2$, $\deg(w_5) = 2$.

Since $v_1$ and $w_1$ are the only vertices of degree $3$, and $v_5$ and $w_3$ the only ones of degree $1$, any isomorphism must send $v_1 \mapsto w_1$ and $v_5 \mapsto w_3$. Try

$$f(v_1) = w_1,\quad f(v_2) = w_4,\quad f(v_3) = w_2,\quad f(v_4) = w_5,\quad f(v_5) = w_3.$$

Every edge of $G$ maps to an edge of $H$:

- $(v_1, v_2) \mapsto (w_1, w_4) \in F$
- $(v_2, v_3) \mapsto (w_4, w_2) \in F$
- $(v_3, v_4) \mapsto (w_2, w_5) \in F$
- $(v_4, v_1) \mapsto (w_5, w_1) \in F$
- $(v_1, v_5) \mapsto (w_1, w_3) \in F$

The five images are exactly the five edges of $F$, so $f$ is a bijection that preserves adjacency in both directions. Hence $G$ and $H$ are isomorf (isomorphic).
