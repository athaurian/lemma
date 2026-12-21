---
id: "alin-notes-materi-ajar-5-2a-deplin-q10"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 10
question_label: "Apakah bebas linear di R2?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 26)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah bebas linear di $R^2$?

Terapkan prosedur untuk menentukan apakah himp berikut bebas linear $\{(1, -2), (3, 5)\}$

Jawab:

## Hint

Form the coefficient matrix with the vectors as columns and compute its determinant.

## Solution

Write $\alpha(1,-2) + \beta(3,5) = (0,0)$, that is
$$\begin{aligned} \alpha + 3\beta &= 0 \\ -2\alpha + 5\beta &= 0 \end{aligned}$$
with coefficient matrix
$$A = \begin{pmatrix} 1 & 3 \\ -2 & 5 \end{pmatrix}.$$
Since $\det A = 1 \cdot 5 - 3 \cdot (-2) = 11 \neq 0$, $A$ is invertible and $A x = 0$ has only the trivial solution $\alpha = \beta = 0$. Therefore $\{(1,-2),(3,5)\}$ is **bebas linear** (independent).
