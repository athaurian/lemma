---
id: dm2-slides-04-graf-part-1-q05
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 5
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q05.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 26)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
- The slide prints the second edge of E as the set {2, 3} instead of a tuple.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q05
---

## Problem

Berikanlah dua subgraf dari graf $G = (V, E)$ di mana $V = \{ 1, 2, 3 \}$ dan $E = \{ (1, 2), \{2, 3\}, (3, 1) \}$

## Hint

A subgraph keeps a subset of the vertices and a subset of the edges.

## Solution

A subgraph $H = (W, F)$ of $G$ has $W \subseteq V$ and $F \subseteq E$. Two examples:

1. $H_1 = (W_1, F_1)$ with $W_1 = \{ 1, 3 \}$ and $F_1 = \emptyset$. Here both remaining vertices are isolated.
2. $H_2 = (W_2, F_2)$ with $W_2 = V$ and $F_2 = \{ (1, 2), (3, 1) \}$. Here vertex $2$ is isolated.

Both satisfy the subgraph condition, and the slide exhibits exactly these two.