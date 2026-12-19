---
id: dm2-slides-04-graf-part-1-q10
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 10
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q10.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 39)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q10
---

## Problem

Tentukan matriks kehadiran graf $G = (V, E)$ dengan $V = \{ v_1, v_2, v_3, v_4 \}$ dan $E = \{ e_1, e_2, e_3, e_4, e_5, e_6, e_7, e_8 \}$ dengan:

$e_1 = (v_1, v_1)$, $e_2 = (v_1, v_2)$, $e_3 = (v_1, v_2)$, $e_4 = (v_2, v_3)$, $e_5 = (v_2, v_3)$, $e_6 = (v_4, v_2)$, $e_7 = (v_3, v_3)$, $e_8 = (v_3, v_4)$

## Hint

One row per vertex and one column per edge. Put 1 at the endpoints of an edge, 2 in the column of a loop, and 0 elsewhere.

## Solution

The incidence matrix has rows $v_1$ to $v_4$ and columns $e_1$ to $e_8$. An entry is 1 when the vertex is an endpoint of the edge, 2 when the edge is a loop at the vertex, and 0 otherwise:

$$M = \begin{bmatrix} 2 & 1 & 1 & 0 & 0 & 0 & 0 & 0 \\ 0 & 1 & 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 1 & 0 & 2 & 1 \\ 0 & 0 & 0 & 0 & 0 & 1 & 0 & 1 \end{bmatrix}$$

Every column sums to 2, which reflects that each edge has two endpoints, with a loop column carrying a single 2.