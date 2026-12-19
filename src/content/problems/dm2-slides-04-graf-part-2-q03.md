---
id: "dm2-slides-04-graf-part-2-q03"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 04 Graf (Part 2)"
paper_slug: "dm2-slides-04-graf-part-2"
question_number: 3
question_label: "Contoh"
points: null
language: "id"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-04-graf-part-2-q03.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/04 - Graf/04 - Graf - Part 2.pdf (p. 10)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "The slide prints the adjacency matrix and $A^2$ as the worked answer, so the entry is checked by script."
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Tentukan jumlah lintasan dengan panjang 2 pada graf $G$ berikut.

![Graf berarah dengan $a \to b \to c$](/diagrams/dm2-slides-04-graf-part-2-q03-fig1.svg)

## Hint

Count the walks of length 2 by squaring the adjacency matrix, or by listing every pair of consecutive arrows.

## Solution

With vertex order $a, b, c$ the adjacency matrix is

$$A = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}, \qquad A^2 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}\begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}.$$

The single nonzero entry is $(A^2)_{ac} = 1$, so there is exactly $\boxed{1}$ lintasan dengan panjang 2, namely $a \to b \to c$ (from $a$ to $c$).
