---
id: "dm2-slides-04-graf-part-2-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 2
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 8)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the classification as the worked answer, so the entry is checked by script against the figure."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Graf di samping mempunyai beberapa sirkuit:

$$S_1 = \langle e_1, e_2, e_4, e_5, e_6 \rangle = \langle a, b, c, d, h, a \rangle$$
$$S_2 = \langle e_1, e_2, e_4, e_8, e_9, e_{11}, e_5, e_6 \rangle = \langle a, b, c, d, g, e, d, h, a \rangle$$
$$S_3 = \langle e_1, e_2, e_4, e_8, e_9, e_{10}, e_4, e_5, e_6 \rangle = \langle a, b, c, d, g, e, c, d, h, a \rangle$$

Tentukan manakah yang merupakan sirkuit sederhana dan manakah yang merupakan sirkuit elementer.

![Graf dengan sisi berlabel $e_1$ sampai $e_{11}$](/diagrams/dm2-slides-04-graf-part-2-q02-fig1.svg)

## Hint

A circuit is simple when it never uses the same edge twice, and elementary when its only repeated vertex is the start and end vertex.

## Solution

Using the edge labels of the figure, $e_1=(a,b)$, $e_2=(b,c)$, $e_4=(c,d)$, $e_5=(d,h)$, $e_6=(h,a)$, $e_8=(d,g)$, $e_9=(g,e)$, $e_{10}=(e,c)$, $e_{11}=(e,d)$:

- $S_1$: every edge is used once and the only repeated vertex is $a$ (start and end), so it is a **sirkuit sederhana** and a **sirkuit elementer**.
- $S_2$: every edge is used once, so it is simple, but vertex $d$ is visited twice, so it is **not** elementary.
- $S_3$: edge $e_4=(c,d)$ is used twice, so it is **not** simple, and vertices $c$ and $d$ are each visited twice, so it is **not** elementary either.
