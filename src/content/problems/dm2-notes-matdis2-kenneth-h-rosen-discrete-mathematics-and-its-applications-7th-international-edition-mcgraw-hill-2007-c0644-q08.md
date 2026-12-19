---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 8
question_label: "9.6 #8"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q08.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

8. Determine whether the relations represented by these zero-one matrices are partial orders.

a) $\begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$

b) $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{bmatrix}$

c) $\begin{bmatrix} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \end{bmatrix}$

## Hint

Check the diagonal for reflexivity, then look for a $1$ mirrored across the diagonal for antisymmetry, and for a two-step path $i \to j \to k$ whose shortcut $i \to k$ is missing.

## Solution

a) Reflexive and antisymmetric, but not transitive: position $(2,1)$ and position $(1,3)$ force position $(2,3)$, which is $0$.

b) Reflexive, antisymmetric, and transitive, so it represents a partial order.

c) Reflexive and antisymmetric, but not transitive: position $(4,1)$ and position $(1,3)$ force position $(4,3)$, which is $0$.

## Answer

Only b) is a partial order.
