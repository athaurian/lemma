---
id: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q17"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 8.2 Transformasi Linear Inverse, Isomorfisma"
paper_slug: "alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma"
question_number: 17
question_label: "Contoh 19"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-8-2-transformasi-linear-inverse-isomorfisma-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 8_2 Transformasi Linear Inverse, Isomorfisma.pdf (p. 32)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The printed matrix B has (1,2) entry 2, but the product displayed on the slide gives (1,2) entry 1, and the printed det(B) = -2 matches the corrected matrix. See the Verification Note."
---

## Problem

Contoh 19: dua matriks similar

Matriks $A$ dan $B$ berikut ini similar.

$$A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 \\ 6 & 4 \end{bmatrix}, \qquad P = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}, \qquad P^{-1} = \begin{bmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{bmatrix}.$$

Tunjukkan bahwa $B = P A P^{-1}$ dan perhatikan bahwa $\det(A) = \det(B) = -2$ serta $\operatorname{trace}(A) = \operatorname{trace}(B) = 5$.

## Hint

Compute $PA$ first, then multiply on the right by $P^{-1}$. A similarity preserves the determinant and the trace, so check those numbers against both matrices.

## Solution

The matrices $P$ and $P^{-1}$ are inverse to each other because $\frac{1}{2}$ is the reciprocal of $2$. Now

$$PA = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ 6 & 8 \end{bmatrix},$$

and

$$PAP^{-1} = \begin{bmatrix} 1 & 2 \\ 6 & 8 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & \frac{1}{2} \end{bmatrix} = \begin{bmatrix} 1 & 1 \\ 6 & 4 \end{bmatrix}.$$

For $A$,

$$\det(A) = 1 \cdot 4 - 2 \cdot 3 = -2, \qquad \operatorname{trace}(A) = 1 + 4 = 5.$$

For the computed product $\begin{bmatrix} 1 & 1 \\ 6 & 4 \end{bmatrix}$,

$$\det = 1 \cdot 4 - 1 \cdot 6 = -2, \qquad \operatorname{trace} = 1 + 4 = 5,$$

in agreement with the printed values.

[Verification Note: the matrix printed as $B = \begin{bmatrix} 1 & 2 \\ 6 & 4 \end{bmatrix}$ has determinant $4 - 12 = -8$ and is not equal to $PAP^{-1}$. The product is $\begin{bmatrix} 1 & 1 \\ 6 & 4 \end{bmatrix}$, whose determinant is $-2$ and whose trace is $5$, so the $(1,2)$ entry of the printed $B$ appears to be a typo for $1$.]

The determinant and the trace are invariant under similarity, so the equality of both numbers for $A$ and $P A P^{-1}$ is expected. Note that equal determinant and trace do not by themselves imply similarity.
