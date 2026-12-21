---
id: "alin-notes-materi-ajar-5-2a-deplin-q08"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2a Dependensi Linear"
paper_slug: "alin-notes-materi-ajar-5-2a-deplin"
question_number: 8
question_label: "Apakah himpunan berikut ini bebas linier?"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 2
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2a-deplin-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2a DepLin.pdf (pp. 23-24)"
rubric_files: []
has_diagram: false
---

## Problem

Apakah himpunan berikut ini bebas linier?

$S = \{v_1, v_2, v_3\}$,

$v_1 = (2, 1, 0), v_2 = (1, 1, 1), v_3 = (2, 1, 1)$

Jawab:

- Dibentuk spl homogen dengan matriks koefisien $A$.
- Kolom-kolom $A$ adalah vektor-vektor $v_1, v_2, v_3$
- Selesaikan spl homogen tersebut
  - Apabila spl memiliki tepat satu solusi, maka $S$ bebas linier
  - Apabila memiliki tak hingga banyak solusi, maka $S$ bergantung linier

## Hint

Write $\alpha_1v_1 + \alpha_2v_2 + \alpha_3v_3 = 0$ component by component and solve the resulting homogeneous system.

## Solution

Write $\alpha_1(2,1,0) + \alpha_2(1,1,1) + \alpha_3(2,1,1) = 0$, which gives
$$\begin{aligned} 2\alpha_1 + \alpha_2 + 2\alpha_3 &= 0 \\ \alpha_1 + \alpha_2 + \alpha_3 &= 0 \\ \alpha_2 + \alpha_3 &= 0 \end{aligned}$$
with coefficient matrix
$$A = \begin{pmatrix} 2 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}, \qquad \begin{pmatrix} 2 & 1 & 2 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}\begin{pmatrix} \alpha_1 \\ \alpha_2 \\ \alpha_3 \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}.$$
From the third equation $\alpha_2 = -\alpha_3$. The second gives $\alpha_1 = -\alpha_2 - \alpha_3 = 0$. The first then gives $0 + (-\alpha_3) + 2\alpha_3 = \alpha_3 = 0$, hence also $\alpha_2 = 0$.

The solution is $(\alpha_1, \alpha_2, \alpha_3) = (0,0,0)$, exactly one solution, so $S$ is **bebas linier** (independent).

As a check, $\det A = 2(1 - 1) - 1(1 - 0) + 2(1 - 0) = 1 \neq 0$.
