---
id: "dm2-slides-04-graf-part-2-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 1
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q01.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 7)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the classification as the worked answer, so the entry is checked by script against the figure."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Perhatikan beberapa lintasan dari $a$ ke $f$ yaitu:

$$L_1 = \langle e_1, e_2, e_3 \rangle = \langle a, b, c, f \rangle$$
$$L_2 = \langle e_1, e_2, e_4, e_8, e_9, e_{10}, e_3 \rangle = \langle a, b, c, d, g, e, c, f \rangle$$
$$L_3 = \langle e_1, e_2, e_4, e_7, e_2, e_4, e_8, e_9, e_{10}, e_3 \rangle = \langle a, b, c, d, b, c, d, g, e, c, f \rangle$$

Tentukan manakah yang merupakan lintasan sederhana dan manakah yang merupakan lintasan elementer.

![Graf dengan sisi berlabel $e_1$ sampai $e_{11}$](/diagrams/dm2-slides-04-graf-part-2-q01-fig1.svg)

## Hint

A path is simple when it never uses the same edge twice, and elementary when it never visits the same vertex twice.

## Solution

Read the edge sequences off the figure, where the graph has vertices $a$ through $h$ and edges $e_1=(a,b)$, $e_2=(b,c)$, $e_3=(c,f)$, $e_4=(c,d)$, $e_5=(d,h)$, $e_6=(a,h)$, $e_7=(b,d)$, $e_8=(d,g)$, $e_9=(e,g)$, $e_{10}=(c,e)$, $e_{11}=(d,e)$.

- $L_1 = \langle e_1, e_2, e_3 \rangle$: no edge repeats, so it is a **lintasan sederhana**, and its vertices $\langle a, b, c, f \rangle$ are all distinct, so it is also a **lintasan elementer**.
- $L_2$: no edge repeats, so it is simple, but vertex $c$ appears twice, so it is **not** elementary.
- $L_3$: edge $e_2=(b,c)$ and edge $e_4=(c,d)$ are each used twice, so it is **not** simple, and vertices $b$, $c$, $d$ each appear twice, so it is **not** elementary.

This matches the slide's answer: $L_1$ is both simple and elementary, $L_2$ is simple but not elementary, and $L_3$ is neither.
