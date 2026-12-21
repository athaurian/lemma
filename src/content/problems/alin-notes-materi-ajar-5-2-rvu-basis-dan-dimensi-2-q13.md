---
id: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.2 RVU Basis dan Dimensi"
paper_slug: "alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2"
question_number: 13
question_label: "Contoh 19 no. 2"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-2-rvu-basis-dan-dimensi-2-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_2 RVU Basis dan Dimensi-2.pdf (p. 35)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example (Contoh 19 no. 2) from the RVU Basis dan Dimensi deck, answered on p. 37 and p. 38. No rubric or answer key exists."
  - "The problem slide (p. 35) prints v_2 = (1,1,1), while the answer slides (p. 37, p. 38) use v_2 = (1,1,0). The statement keeps the printed (1,1,1), and the solution treats both readings."
  - "On p. 37 the second entry of the solution vector is labelled k_3, but it is k_2."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 19 no. 2:

Tentukan basis di $R^3$, jika diberikan $v_1 = (0, 0, 1)$, $v_2 = (1, 1, 1)$, $v_3 = (0, 1, 0)$, dan $v_4 = (-2, 1, 0)$.

## Hint

Test the four vectors for linear independence by solving $k_1v_1 + k_2v_2 + k_3v_3 + k_4v_4 = 0$. If they are dependent, discard one vector and check that the remaining three are independent.

## Solution

Set up $k_1v_1 + k_2v_2 + k_3v_3 + k_4v_4 = \mathbf{0}$, that is,
$$\begin{bmatrix} 0 & 1 & 0 & -2 \\ 0 & 1 & 1 & 1 \\ 1 & 1 & 0 & 0 \end{bmatrix}\begin{bmatrix} k_1 \\ k_2 \\ k_3 \\ k_4 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}.$$

The reduced row echelon form of the coefficient matrix is
$$\begin{bmatrix} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 3 \end{bmatrix},$$
so the general solution is
$$(k_1, k_2, k_3, k_4) = (-2t, 2t, -3t, t), \quad t \in R,$$
with particular solution $(-2, 2, -3, 1)$. A nonzero solution exists, so the four vectors are linearly dependent. Concretely,
$$-2v_1 + 2v_2 - 3v_3 + v_4 = \mathbf{0}.$$

Discard $v_4$ and check the remaining three vectors:
$$\det\begin{bmatrix} 0 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix} = 1 \ne 0,$$
so $\{v_1, v_2, v_3\}$ is linearly independent, and three independent vectors in $R^3$ span $R^3$. Hence
$$\{v_1, v_2, v_3\} = \{(0, 0, 1), (1, 1, 1), (0, 1, 0)\}$$
is a basis of $R^3$.

The answer slides (pp. 37-38) use $v_2 = (1, 1, 0)$ instead of $(1, 1, 1)$. For that reading the same reduction gives the general solution $(0, 2, -3, 1)t$ printed on the slide, and $\{v_1, v_2, v_3\}$ is again a basis (its determinant is again $1$).
