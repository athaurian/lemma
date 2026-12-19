---
id: dm2-slides-04-graf-part-1-q02
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1
question_number: 2
question_label: Contoh 1
points: null
language: id
topics:
- graphs
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-q02.py
source_files:
- previous-years/ik-22/semester-2/Matematika Diskrit 2/04 - Graf (Part 1).pdf (p. 15)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: null
also_appeared_in:
- dm2-slides-04-graf-part-1-260429-q02
---

## Problem

Tentukan derajat masing-masing vertex pada graf $G = (V, E)$ dengan

- $V = \{ a, b, c, d, e, f \}$
- $E = \{ (a,b), (a,d), (a,d), (a,e), (b,b), (b,c), (b,d), (b,e), (d,e), (d,e), (d,e) \}$

## Hint

The degree of a vertex counts the edge endpoints at that vertex, so every loop adds two and parallel edges add one each.

## Solution

Count the edge endpoints at each vertex, remembering that a loop counts twice:

| Vertex | Endpoints from $E$ | Degree |
| --- | --- | --- |
| $a$ | $(a,b)$, $(a,d)$ twice, $(a,e)$ | 4 |
| $b$ | $(a,b)$, loop $(b,b)$ twice, $(b,c)$, $(b,d)$, $(b,e)$ | 6 |
| $c$ | $(b,c)$ | 1 |
| $d$ | $(a,d)$ twice, $(b,d)$, $(d,e)$ three times | 6 |
| $e$ | $(a,e)$, $(b,e)$, $(d,e)$ three times | 5 |
| $f$ | none | 0 |

Check with the handshaking theorem: $4 + 6 + 1 + 6 + 5 + 0 = 22 = 2 \cdot 11$, and $G$ has $11$ edges.