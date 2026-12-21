---
id: "alin-notes-materi-ajar-5-2a-deplin-q07"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 7
question_label: "Apakah himpunan berikut ini bebas linier?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 22)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah himpunan berikut ini bebas linier?

$S = \{v_1, v_2, v_3\}$

$v_1 = (2, 1, 0)$,

$v_2 = (1, 1, 1)$,

$v_3 = (1, 0, 1)$,

## Hint

Set $\alpha v_1 + \beta v_2 + \gamma v_3 = 0$ and write the three scalar equations as a matrix system.

## Solution

The condition $\alpha(2,1,0) + \beta(1,1,1) + \gamma(1,0,1) = (0,0,0)$ gives
$$\begin{aligned} 2\alpha + \beta + \gamma &= 0 \\ \alpha + \beta &= 0 \\ \beta + \gamma &= 0 \end{aligned}$$
with coefficient matrix
$$A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}.$$
From the second equation $\alpha = -\beta$, and from the third $\gamma = -\beta$. Substituting into the first gives $2(-\beta) + \beta - \beta = -2\beta = 0$, so $\beta = 0$, then $\alpha = \gamma = 0$. The only solution is trivial, so $S$ is **bebas linier** (independent).

As a check, $\det A = 2(1 \cdot 1 - 0 \cdot 1) - 1(1 \cdot 1 - 0 \cdot 0) + 1(1 \cdot 1 - 1 \cdot 0) = 2 - 1 + 1 = 2 \neq 0$.
