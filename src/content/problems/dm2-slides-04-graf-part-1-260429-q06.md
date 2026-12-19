---
id: dm2-slides-04-graf-part-1-260429-q06
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 6
question_label: Contoh
points: null
language: id
topics:
- graphs
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q06.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 31)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: dm2-slides-04-graf-part-1-q06
also_appeared_in:
- dm2-slides-04-graf-part-1-q06
---

## Problem

Tentukan graf gabungan dari $G_1 = (\{ a, b \}, \{ (a, b) \})$ dan $G_2 = (\{ b, c, d \}, \{ (b, c), (b, d) \})$

## Hint

The union takes the union of the vertex sets and the union of the edge sets.

## Solution

For $G = G_1 \cup G_2$ the vertex set is

$$V = V_1 \cup V_2 = \{ a, b, c, d \}$$

and the edge set is

$$E = E_1 \cup E_2 = \{ (a, b), (b, c), (b, d) \}.$$

So $G = (\{ a, b, c, d \}, \{ (a, b), (b, c), (b, d) \})$, which matches the slide's answer.