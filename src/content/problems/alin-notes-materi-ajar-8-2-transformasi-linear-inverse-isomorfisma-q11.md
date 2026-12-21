---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 11
question_label: "Contoh 15"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q11.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 23)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The figure is a sketch of T sending a into a rotated and halved vector. It is described in the solution instead of being embedded."
---

## Problem

Contoh 15: Inverse transformasi linear

$T: \mathbb{R}^2 \to \mathbb{R}^2$ didefinisikan oleh

$$T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -y \\ \frac{x}{2} \end{bmatrix}.$$

Tentukan matriks standar $T$, matriks standar $T^{-1}$, dan rumus $T^{-1}$. Tunjukkan bahwa $T^{-1}$ adalah inverse dari $T$.

## Hint

Read the standard matrix off the coefficients of $x$ and $y$, then invert the $2 \times 2$ matrix. A matrix inverse is checked by multiplying it with the original matrix.

## Solution

The output components are $-y = 0 \cdot x - 1 \cdot y$ and $\frac{x}{2} = \frac{1}{2} \cdot x + 0 \cdot y$, so the standard matrix is

$$[T] = \begin{bmatrix} 0 & -1 \\ \frac{1}{2} & 0 \end{bmatrix}, \qquad \det([T]) = 0 \cdot 0 - (-1)\frac{1}{2} = \frac{1}{2}.$$

For a $2 \times 2$ matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the inverse is $\frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$, hence

$$[T^{-1}] = \frac{1}{\frac{1}{2}}\begin{bmatrix} 0 & 1 \\ -\frac{1}{2} & 0 \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -1 & 0 \end{bmatrix}.$$

Therefore

$$T^{-1}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 0 & 2 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2y \\ -x \end{bmatrix}.$$

The two matrices are inverse to each other:

$$\begin{bmatrix} 0 & 2 \\ -1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ \frac{1}{2} & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \qquad \begin{bmatrix} 0 & -1 \\ \frac{1}{2} & 0 \end{bmatrix}\begin{bmatrix} 0 & 2 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

In particular,

$$T^{-1}\left(T\begin{bmatrix} x \\ y \end{bmatrix}\right) = T^{-1}\begin{bmatrix} -y \\ \frac{x}{2} \end{bmatrix} = \begin{bmatrix} 2 \cdot \frac{x}{2} \\ -(-y) \end{bmatrix} = \begin{bmatrix} x \\ y \end{bmatrix}.$$
