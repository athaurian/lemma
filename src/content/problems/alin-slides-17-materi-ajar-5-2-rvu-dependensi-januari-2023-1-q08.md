---
id: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Vektor Umum: Dependensi Linier, Himpunan Perentang, Basis dan Dimensi (Materi Ajar 5_2, Jan 2023)"
paper_slug: "alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1"
question_number: 8
question_label: "Matriks koordinat M^2x2"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-17-materi-ajar-5-2-rvu-dependensi-januari-2023-1-q08.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/17_Materi Ajar 5_2 RVU Dependensi Januari 2023 (1).pdf (p. 27)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
  - "Lecture slide worked example from the Ruang Vektor Umum (Materi Ajar 5_2) deck; the slide prints both coordinate vectors."
  - "The slide's first bullet prints a = (1, 2, 3), copied from page 25, while the a of this slide is the matrix [[2,1],[1,0]]. The printed text is kept verbatim and the solution works with the matrix."
---

## Problem

Matriks koordinat

Diberikan dua basis berbeda dari $M^{2 \times 2}$: $B_1$, $B_2$

$$ B_1 = \left\{ \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix} \right\} $$

$$ B_2 = \left\{ \begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix}, \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}, \begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} \right\}, \qquad \mathbf{a} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix} $$

- Nyatakan $\mathbf{a} = (1, 2, 3)$ sebagai kombinasi linier vektor-vektor basis.
- Nyatakan matriks koordinat $\mathbf{a}$ relatif terhadap dua basis tersebut.

## Hint

$M^{2 \times 2}$ is four-dimensional. For $B_1$ read the four entries of $\mathbf{a}$. For $B_2$ write $\mathbf{a} = \alpha_1 \mathbf{v}_1 + \dots + \alpha_4 \mathbf{v}_4$, compare the four entries of the matrices, and solve the resulting system.

## Solution

The first bullet repeats the tuple $(1, 2, 3)$ from the previous slide, but the vector of this slide is the matrix $\mathbf{a} = \begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$, and that is what the coordinate computation uses.

Relative to $B_1$:

$$ \mathbf{a} = 2\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} + 1\begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} + 1\begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix} + 0\begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}, \qquad [\mathbf{a}]_{B_1} = \begin{bmatrix} 2 \\ 1 \\ 1 \\ 0 \end{bmatrix}. $$

Relative to $B_2$, write

$$ \mathbf{a} = \alpha_1\begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix} + \alpha_2\begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix} + \alpha_3\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix} + \alpha_4\begin{bmatrix} 0 & 0 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 5\alpha_1 + \alpha_2 & \alpha_2 + \alpha_3 \\ \alpha_2 + \alpha_4 & \alpha_2 + \alpha_3 + \alpha_4 \end{bmatrix}. $$

Comparing entries with $\begin{bmatrix} 2 & 1 \\ 1 & 0 \end{bmatrix}$ gives $5\alpha_1 + \alpha_2 = 2$, $\alpha_2 + \alpha_3 = 1$, $\alpha_2 + \alpha_4 = 1$, and $\alpha_2 + \alpha_3 + \alpha_4 = 0$. The last three equations give $\alpha_2 = 2$, $\alpha_3 = -1$, $\alpha_4 = -1$, and then $5\alpha_1 = 0$, so $\alpha_1 = 0$:

$$ \mathbf{a} = 0\mathbf{v}_1 + 2\mathbf{v}_2 - 1\mathbf{v}_3 - 1\mathbf{v}_4, \qquad [\mathbf{a}]_{B_2} = \begin{bmatrix} 0 \\ 2 \\ -1 \\ -1 \end{bmatrix}. $$

The slide prints the same two coordinate vectors.
