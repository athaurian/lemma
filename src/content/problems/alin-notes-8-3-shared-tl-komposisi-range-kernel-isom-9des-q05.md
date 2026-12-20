---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 5
question_label: "Matriks standard proyeksi-rotasi"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The caption says rotasi sejauh beta while the printed rotation matrix uses alpha. The solution uses alpha and notes the beta version."
  - "The slide prints the final product as [[cos alpha, 0], [0, 0]]. The correct product is [[cos alpha, 0], [sin alpha, 0]], so the printed entry at row 2, column 1 is wrong."
---

## Problem

Matriks standard proyeksi - rotasi

Proyeksi pada sumbu-x dilanjutkan rotasi sejauh $\beta$

Tentukan $[T_2 \circ T_1]$.

## Hint

Write $[T_1]$ for projection and $[T_2]$ for rotation, then use $[T_2 \circ T_1] = [T_2][T_1]$.

## Solution

The projection on the $x$-axis has matrix $[T_1] = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$. Rotation has matrix $[T_2] = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}$, where $\alpha$ is the angle used in the printed matrix (the caption says $\beta$, but the matrix entries are $\alpha$).

$$[T_2 \circ T_1] = \begin{bmatrix} \cos\alpha & -\sin\alpha \\ \sin\alpha & \cos\alpha \end{bmatrix}\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix} = \begin{bmatrix} \cos\alpha & 0 \\ \sin\alpha & 0 \end{bmatrix}.$$

Check: $e_1$ is fixed by the projection and then rotated to $\begin{pmatrix} \cos\alpha \\ \sin\alpha \end{pmatrix}$, the first column, and $e_2$ is projected to $0$, giving the zero second column.

The slide prints the last product as $\begin{bmatrix} \cos\alpha & 0 \\ 0 & 0 \end{bmatrix}$, so its entry at row 2, column 1 should be $\sin\alpha$. With rotation angle $\beta$ the result is $\begin{bmatrix} \cos\beta & 0 \\ \sin\beta & 0 \end{bmatrix}$.
