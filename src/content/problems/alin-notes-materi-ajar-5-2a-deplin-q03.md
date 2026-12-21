---
id: "alin-notes-materi-ajar-5-2a-deplin-q03"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 3
question_label: "Apakah himpunan berikut ini bebas linier?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 16)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah himpunan berikut ini bebas linier?

$S = \{v_1, v_2, v_3\}$

$v_1 = (2, 1, 0)$,

$v_2 = (1, 1, 1)$,

$v_3 = (3, 2, 2)$

$T = \{(1, 0, 0), (0, 1, 0), (0, 0, 1)\}$

$R = \{(2, 0, 0), (0, 11, 0), (0, 0, -1)\}$

## Hint

For three vectors in $\mathbb{R}^3$, put them as columns of a $3 \times 3$ matrix. The set is independent exactly when the determinant is nonzero.

## Solution

For each set, let $A$ be the matrix whose columns are the vectors. The set is linearly independent exactly when the homogeneous system $A x = 0$ has only the trivial solution, that is, when $\det A \neq 0$.

For $S$,
$$\det A_S = \begin{vmatrix} 2 & 1 & 3 \\ 1 & 1 & 2 \\ 0 & 1 & 2 \end{vmatrix} = 2(2 - 2) - 1(2 - 0) + 3(1 - 0) = 1 \neq 0,$$
so $S$ is **bebas linier** (independent).

For $T$, the columns are the standard basis of $\mathbb{R}^3$, and $\det A_T = 1 \neq 0$, so $T$ is **bebas linier**.

For $R$,
$$\det A_R = 2 \cdot 11 \cdot (-1) = -22 \neq 0,$$
since $A_R$ is diagonal with nonzero diagonal entries, so $R$ is **bebas linier**.

The annotated slide marks $T$ and $R$ as bebas, which agrees with the computation. All three sets are linearly independent.
