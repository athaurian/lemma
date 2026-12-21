---
id: "alin-notes-materi-ajar-5-2a-deplin-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 9
question_label: "Apakah bebas linear di R2?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q09.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah bebas linear di $R^2$?

$S = \{(1, -2), (-3, 6)\}$

Jawab:

## Hint

Check whether one vector is a scalar multiple of the other.

## Solution

Write $\alpha(1,-2) + \beta(-3,6) = (0,0)$, that is
$$\begin{aligned} \alpha - 3\beta &= 0 \\ -2\alpha + 6\beta &= 0 \end{aligned}$$
with coefficient matrix
$$A = \begin{pmatrix} 1 & -3 \\ -2 & 6 \end{pmatrix}.$$
Since $\det A = 1 \cdot 6 - (-3)(-2) = 0$, $A$ is not invertible and $A x = 0$ has infinitely many solutions. Therefore $S$ is **bergantung linear** (dependent).

Directly, $(-3, 6) = -3(1, -2)$, which is the nontrivial relation $3(1,-2) + 1(-3,6) = (0,0)$.

The annotated slide reaches the same conclusion: the coefficient matrix is not invertible, so there are infinitely many solutions, and $S$ is bergantung linear.
