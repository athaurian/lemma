---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 5
question_label: "Matriks standar proyeksi - rotasi"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 11)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide has no printed task sentence. The task is taken from the slide title and from the computation displayed on it."
  - "The figure is a sketch of the composition on a vector a. It is described in the solution instead of being embedded."
---

## Problem

Matriks standar proyeksi - rotasi

Proyeksi kemudian rotasi. Misalkan $T_1$ adalah proyeksi ortogonal pada sumbu-$x$ dan $T_2$ adalah rotasi sebesar $\alpha$ terhadap titik asal.

Tentukan $[T_1]$, $[T_2]$, dan $[T_2 \circ T_1]$.

## Hint

Project onto the $x$-axis first, then rotate the resulting horizontal vector by $\alpha$. Multiply the standard matrices as $[T_2][T_1]$.

## Solution

The projection keeps the $x$-coordinate and kills the $y$-coordinate, and the rotation matrix was used in the previous examples:

$$[T_1] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad [T_2] = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}.$$

Therefore

$$[T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} \cos\alpha & 0 \\ \sin\alpha & 0 \end{bmatrix}.$$

Equivalently, a vector $\begin{bmatrix} x \\ y \end{bmatrix}$ is first sent to $\begin{bmatrix} x \\ 0 \end{bmatrix}$ and then rotated to $x\begin{bmatrix} \cos\alpha \\ \sin\alpha \end{bmatrix}$. The image is always a multiple of $(\cos\alpha, \sin\alpha)$, so the range is the line through the origin at angle $\alpha$, and the composition has rank 1.
