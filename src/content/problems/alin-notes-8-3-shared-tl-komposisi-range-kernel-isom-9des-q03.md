---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 3
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (p. 12)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 10: Komposisi rotasi dan proyeksi

a. Rotasi kemudian proyeksi

b. Proyeksi kemudian rotasi

## Hint

Write rotation by $\beta$ and orthogonal projection on the $x$-axis as matrices, then multiply them in the order in which each part applies the transformations.

## Solution

Let $R_\beta = \begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix}$ be rotation by $\beta$ and $P = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ orthogonal projection on the $x$-axis.

a. Rotate, then project:

$$[T_2 \circ T_1] = [T_2][T_1] = P R_\beta = \begin{bmatrix} \cos\beta & -\sin\beta \\ 0 & 0 \end{bmatrix}.$$

b. Project, then rotate:

$$[T_2 \circ T_1] = [T_2][T_1] = R_\beta P = \begin{bmatrix} \cos\beta & 0 \\ \sin\beta & 0 \end{bmatrix}.$$

The matrices differ, so the two compositions are different transformations. For example, with $a = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$ and $\beta = 45^\circ$:

$$P R_\beta\, a = \begin{bmatrix} -\frac{\sqrt2}{2} \\ 0 \end{bmatrix}, \qquad R_\beta P\, a = \begin{bmatrix} 0 \\ 0 \end{bmatrix}.$$

Conclusion, as printed on the slide: *Komposisi transformasi linier tidak komutatif.*
