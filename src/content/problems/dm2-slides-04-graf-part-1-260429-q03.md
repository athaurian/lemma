---
id: dm2-slides-04-graf-part-1-260429-q03
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 3
question_label: Contoh 2
points: null
language: id
topics:
- graphs
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q03.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 16)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
duplicate_of: dm2-slides-04-graf-part-1-q03
also_appeared_in:
- dm2-slides-04-graf-part-1-q03
---

## Problem

Berapa jumlah sisi pada graf $G$ yang mempunyai 15 vertex yang masing-masing verteksnya berderajat 6?

## Hint

Sum all degrees and use the handshaking theorem, which says the sum equals twice the number of edges.

## Solution

Each of the 15 vertices has degree 6, so the total degree is

$$\sum_{i=1}^{15} \deg(v_i) = 15 \cdot 6 = 90.$$

By the handshaking theorem this equals $2m$, where $m$ is the number of edges:

$$90 = 2m \quad \Longrightarrow \quad m = 45.$$

So the graph has 45 edges. Such a graph exists, for example the circulant graph on 15 vertices that joins each vertex to its neighbours at distance 1, 2, and 3.