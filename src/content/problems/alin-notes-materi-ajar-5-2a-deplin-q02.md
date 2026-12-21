---
id: "alin-notes-materi-ajar-5-2a-deplin-q02"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 2
question_label: "Bebas atau bergantung linear"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q02.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 7)"
rubric_files: []
has_diagram: false
---

## Problem

Bebas atau bergantung linear

1. $(2, 3, -1)$ dan $(0, 0, 0)$
2. $2x^2 + 3$ dan $0$
3. $\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ dan $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$

## Hint

Look at the second element of each pair and recall that the zero vector is a multiple of every vector.

## Solution

Every pair contains the zero vector, and $0 = 0 \cdot v$ for every $v$. Equivalently, the relation $0 \cdot v + 1 \cdot 0 = 0$ is a nontrivial linear combination of the pair, so each pair is **bergantung linear** (dependent).

1. $(0, 0, 0) = 0 \cdot (2, 3, -1)$.
2. $0 = 0 \cdot (2x^2 + 3)$.
3. $\begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = 0 \cdot \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$.

The zero vector is linearly dependent with every vector in its vector space.
