---
id: "alin-notes-materi-ajar-5-2a-deplin-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 11
question_label: "Apakah bebas linear di R2?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 27)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah bebas linear di $R^2$?

Terapkan prosedur untuk menentukan apakah himp berikut bebas linear $\{(1, -2), (3, 5), (1, 1)\}$

Jawab:

## Hint

Three vectors in $\mathbb{R}^2$ cannot be independent. Find an explicit nonzero combination, or count equations against unknowns.

## Solution

Write $\alpha(1,-2) + \beta(3,5) + \gamma(1,1) = (0,0)$, that is
$$\begin{aligned} \alpha + 3\beta + \gamma &= 0 \\ -2\alpha + 5\beta + \gamma &= 0 \end{aligned}$$
and in matrix form
$$\begin{pmatrix} 1 & 3 & 1 \\ -2 & 5 & 1 \end{pmatrix}\begin{pmatrix} \alpha \\ \beta \\ \gamma \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
There are 3 unknowns and only 2 equations, so there is at least one free variable and the system has infinitely many solutions. Therefore the set is **bergantung linear** (dependent).

Explicitly, subtracting the second equation from the first gives $3\alpha - 2\beta = 0$. Taking $\alpha = 2$ gives $\beta = 3$ and $\gamma = -11$, and indeed
$$2(1,-2) + 3(3,5) - 11(1,1) = (0,0).$$

The annotated slide concludes the same way: at least one variable is free, there are infinitely many solutions, so the set is bergantung linear.
