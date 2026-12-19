---
id: "dm2-slides-04-graf-part-2-q05"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 5
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 12)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints $A$ and $A^2$ and the answer 18, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan jumlah lintasan dengan panjang 3 pada graf $G$ berikut.

![Graf tak berarah dengan $c$ terhubung ke $a$, $b$, dan $d$](/diagrams/dm2-slides-04-graf-part-2-q05-fig1.svg)

## Hint

Compute $A^3 = A^2 \cdot A$ and add all of its entries.

## Solution

With vertex order $a, b, c, d$,

$$A = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}, \qquad A^2 = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 3 & 0 \\ 1 & 1 & 0 & 1 \end{bmatrix},$$

and

$$A^3 = A^2 A = \begin{bmatrix} 1 & 1 & 0 & 1 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 3 & 0 \\ 1 & 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 3 & 0 \\ 0 & 0 & 3 & 0 \\ 3 & 3 & 0 & 3 \\ 0 & 0 & 3 & 0 \end{bmatrix}.$$

The entries of $A^3$ sum to $3+3+3+3+3+3 = \boxed{18}$ walks of length 3.