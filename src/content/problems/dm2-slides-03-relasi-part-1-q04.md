---
id: "dm2-slides-03-relasi-part-1-q04"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 4
question_label: "Slide 35"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Himpunan $A = \{1,2,3\}$ dan $B = \{5,7\}$ di mana dibuat sebuah relasi pada $A \times B$ yaitu
$$R = \{(1,5),(2,5),(3,5),(3,7)\}.$$
Bentuk matriks representasi untuk $R$ adalah ...

## Hint

Index the rows by the elements of $A$ in order and the columns by the elements of $B$ in order. Entry $(i,j)$ is $1$ exactly when $(a_i,b_j) \in R$. Otherwise the entry is $0$.

## Solution

With $A = \{1,2,3\}$ as the row order and $B = \{5,7\}$ as the column order:
$$M_R = \begin{bmatrix} 1 & 0 \\ 1 & 0 \\ 1 & 1 \end{bmatrix}$$

Row 1: $(1,5) \in R$ and $(1,7) \notin R$.

Row 2: $(2,5) \in R$ and $(2,7) \notin R$.

Row 3: $(3,5) \in R$ and $(3,7) \in R$.
