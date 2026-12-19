---
id: "dm2-slides-04-graf-part-2-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 23
question_label: "Latihan"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q23.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 49)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide gives no answer for this exercise, so the Euler path is derived here and checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Selidiki apakah graf berikut mempunyai lintasan atau sirkuit Euler. Jika ya maka tunjukkan salah satunya!

![Graf tak berarah dengan sembilan verteks $a$ sampai $i$](/diagrams/dm2-slides-04-graf-part-2-q23-fig1.svg)

## Hint

List every degree. Exactly two odd vertices means an Euler path, and none means an Euler circuit.

## Solution

The degrees are

$$\deg(a) = 4,\ \deg(b) = 3,\ \deg(c) = 3,\ \deg(d) = 6,\ \deg(e) = 2,\ \deg(f) = 2,\ \deg(g) = 2,\ \deg(h) = 2,\ \deg(i) = 6.$$

Exactly two vertices, $b$ and $c$, have odd degree, so the graph has an **Euler path** but **no Euler circuit**. One Euler path from $b$ to $c$ is

$$L = \langle b, a, d, c, b, i, a, h, i, d, e, f, d, g, i, c \rangle,$$

which uses all 15 edges exactly once.
