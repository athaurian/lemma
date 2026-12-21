---
id: "alin-notes-materi-ajar-5-2a-deplin-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 5
question_label: "Apakah himpunan berikut ini bebas linier?"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (p. 18)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah himpunan berikut ini bebas linier?

$$S = \left\{ \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 2 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 0 \\ 0 & 2 \end{pmatrix} \right\}$$

$$S = \left\{ \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}, \begin{pmatrix} 3 & 2 \\ 1 & -1 \end{pmatrix}, \begin{pmatrix} 10 & -1 \\ 1 & 9 \end{pmatrix}, \begin{pmatrix} 1 & 6 \\ 9 & 2 \end{pmatrix} \right\}$$

## Hint

Flatten each $2 \times 2$ matrix into a vector of $\mathbb{R}^4$ and watch for the zero matrix.

## Solution

A $2 \times 2$ matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ corresponds to the vector $(a, b, c, d)$ in $\mathbb{R}^4$, and dependence is preserved by this correspondence.

For the first set, the vectors are
$$(1,0,0,0), \quad (0,2,0,0), \quad (0,0,1,0), \quad (0,0,0,2).$$
Each has its nonzero entry in a different position, so the only solution of $k_1(1,0,0,0) + \cdots + k_4(0,0,0,2) = 0$ is $k_1 = \cdots = k_4 = 0$. The set is **bebas linier** (independent).

For the second set, the zero matrix is an element. Since $1 \cdot \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$ with a nonzero coefficient, the set is **bergantung linear** (dependent).

The annotated slide marks the first set bebas and the second bergantung, which agrees with the computation.
