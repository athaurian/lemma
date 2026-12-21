---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 3
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 7)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide shows the two compositions only as figures. The task to compare them is stated from the slide title and the printed conclusion."
  - "The figure shows a rotation by beta and the orthogonal projection on the x-axis. The two panels swap which map is applied first."
---

## Problem

Contoh 10: komposisi rotasi dan proyeksi

Misalkan $R$ adalah rotasi sebesar $\beta$ terhadap titik asal dan $P$ adalah proyeksi ortogonal pada sumbu-$x$.

a. Rotasi kemudian proyeksi.

b. Proyeksi kemudian rotasi.

Bandingkan hasil kedua komposisi tersebut.

## Hint

Build the standard matrices of $P$ and $R$, then multiply them in the two possible orders. A single vector where the two results differ proves that the composition is not commutative.

## Solution

The standard matrices are

$$[P] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}, \qquad [R] = \begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix}.$$

a. Rotation first, then projection:

$$[P][R] = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}\begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix} = \begin{bmatrix} \cos\beta & -\sin\beta \\ 0 & 0 \end{bmatrix}.$$

b. Projection first, then rotation:

$$[R][P] = \begin{bmatrix} \cos\beta & -\sin\beta \\ \sin\beta & \cos\beta \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} \cos\beta & 0 \\ \sin\beta & 0 \end{bmatrix}.$$

The two matrices differ whenever $\sin\beta \neq 0$. For a concrete witness take $\beta = \pi/4$ and $\mathbf{a} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$. In (a) the result is $\begin{bmatrix} \frac{\sqrt{2}}{2} \\ 0 \end{bmatrix}$, while in (b) it is $\begin{bmatrix} \frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \end{bmatrix}$. The order changes the outcome, so komposisi transformasi linear tidak komutatif.
