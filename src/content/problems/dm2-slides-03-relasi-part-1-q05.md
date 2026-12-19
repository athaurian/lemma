---
id: "dm2-slides-03-relasi-part-1-q05"
course: "dm2"
academic_year: "2020/2021"
term: "Even"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 03 Relasi (Part 1)"
paper_slug: "dm2-slides-03-relasi-part-1"
question_number: 5
question_label: "Slide 36"
points: null
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-03-relasi-part-1-q05.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 1.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no point weights."
---

## Problem

Himpunan $A = \{1,2,3\}$ di mana dibuat sebuah relasi pada $A \times A$ yaitu
$$R = \{(1,2),(2,3),(3,1),(3,2)\}.$$
Bentuk matriks representasi untuk $R$ adalah ...

## Hint

Rows and columns are both indexed by $A = \{1,2,3\}$ in order. Entry $(i,j)$ is $1$ exactly when $(i,j) \in R$. Otherwise the entry is $0$.

## Solution

With the rows and columns indexed by $1,2,3$:
$$M_R = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$$

Row 1 contains $(1,2)$.

Row 2 contains $(2,3)$.

Row 3 contains $(3,1)$ and $(3,2)$.

Every other entry is $0$.
