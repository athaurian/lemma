---
id: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q10"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 8.3 Komposisi, Range Kernel, Isomorfisma"
paper_slug: "alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des"
question_number: 10
question_label: "Contoh 15"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-8-3-shared-tl-komposisi-range-kernel-isom-9des-q10.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/8.3 shared TL Komposisi, Range Kernel, Isom 9Des.pdf (pp. 33-34)"
rubric_files: []
has_diagram: false
---

## Problem

Contoh 15: Inverse transformasi linier

$T : R^2 \to R^2$ dan didefinisikan $T\begin{pmatrix} x \\ y \end{pmatrix} = \begin{bmatrix} -y \\ \frac{x}{2} \end{bmatrix}$

Tentukan matriks standar $T$ dan matriks standar $T^{-1}$.

## Hint

The columns of $[T]$ are $T(e_1)$ and $T(e_2)$. Invert the $2 \times 2$ matrix and check that $[T][T^{-1}] = I$.

## Solution

Apply $T$ to the standard basis:

$$T(e_1) = T\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{bmatrix} 0 \\ \frac{1}{2} \end{bmatrix}, \qquad T(e_2) = T\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{bmatrix} -1 \\ 0 \end{bmatrix},$$

so

$$[T] = \begin{bmatrix} 0 & -1 \\ \frac{1}{2} & 0 \end{bmatrix}.$$

Its determinant is $0 \cdot 0 - (-1)\cdot \frac{1}{2} = \frac{1}{2} \neq 0$, so $T$ is invertible and

$$[T^{-1}] = [T]^{-1} = \begin{bmatrix} 0 & 2 \\ -1 & 0 \end{bmatrix}.$$

Hence $T^{-1}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{bmatrix} 2y \\ -x \end{bmatrix}$. Check:

$$T^{-1}\left(T\begin{pmatrix} x \\ y \end{pmatrix}\right) = T^{-1}\begin{bmatrix} -y \\ \frac{x}{2} \end{bmatrix} = \begin{bmatrix} 2 \cdot \frac{x}{2} \\ -(-y) \end{bmatrix} = \begin{bmatrix} x \\ y \end{bmatrix}.$$

Both matrices are the ones printed on the slide.
