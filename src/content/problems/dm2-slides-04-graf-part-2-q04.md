---
id: "dm2-slides-04-graf-part-2-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 4
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 11)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the adjacency matrix and $A^2$ as the worked answer, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan jumlah lintasan dengan panjang 2 pada graf $G$ berikut.

![Graf tak berarah dengan $c$ terhubung ke $a$, $b$, dan $d$](/diagrams/dm2-slides-04-graf-part-2-q04-fig1.svg)

## Hint

Square the adjacency matrix and add every entry of $A^2$.

## Solution

With vertex order $a, b, c, d$ the adjacency matrix is

$$A = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}, \qquad A^2 = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 3 & 0 \\ 1 & 1 & 0 & 1 \end{bmatrix}.$$

Every entry of $A^2$ counts the walks of length 2 between the corresponding pair of vertices, so the total is the sum of all entries:

$$1 + 1 + 1 + 1 + 1 + 1 + 3 + 1 + 1 + 1 = \boxed{12}.$$
