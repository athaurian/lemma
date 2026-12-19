---
id: dm2-slides-04-graf-part-1-260429-q04
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Discrete Mathematics 2 - 04 Graf (Part 1)
paper_slug: dm2-slides-04-graf-part-1-260429
question_number: 4
question_label: Slide 20
points: null
language: id
topics:
- graphs
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm2-slides-04-graf-part-1-260429-q04.py
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf (Part 1) 260429.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- Lecture slide worked example. The deck prints no academic year, term, or point weights.
- The task sits inside the Graf Lengkap section without a Contoh label.
duplicate_of: dm2-slides-04-graf-part-1-q04
also_appeared_in:
- dm2-slides-04-graf-part-1-q04
---

## Problem

Berapakah jumlah sisi pada sebuah graf lengkap dengan $n$ buah vertex?

## Hint

Count the edge endpoints at every vertex, then correct for double counting.

## Solution

In a complete graph $K_n$ every vertex is joined to each of the other $n - 1$ vertices. Counting endpoints vertex by vertex gives $n(n - 1)$ endpoints. Every edge has exactly two endpoints, so each edge was counted twice, and the number of edges is

$$\frac{n(n-1)}{2} = \binom{n}{2}.$$

For $n = 1$ this gives $0$, which matches $K_1$ having no edges.