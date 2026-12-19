---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q07"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 7
question_label: "9.6 #7"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q07.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Determine whether the relations represented by these zero-one matrices are partial orders.

a) $\begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

b) $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

c) $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \end{bmatrix}$

## Hint

Translate each matrix condition into a property: all diagonal entries 1 for reflexivity, no off-diagonal pair $m_{ij} = m_{ji} = 1$ for antisymmetry, and $M^2 \le M$ entrywise (Boolean) for transitivity.

## Solution

a) Reflexive and antisymmetric, but not transitive: the $1$ in position $(2,1)$ combined with the $1$ in position $(1,3)$ requires a $1$ in position $(2,3)$, which is $0$.

b) Reflexive, antisymmetric, and transitive, so it represents a partial order.

c) Reflexive and antisymmetric, but not transitive: position $(4,1)$ and position $(1,3)$ force position $(4,3)$, which is $0$.

## Answer

Only b) is a partial order.
