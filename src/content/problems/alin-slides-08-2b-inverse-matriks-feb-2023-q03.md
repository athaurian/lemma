---
id: "alin-slides-08-2b-inverse-matriks-feb-2023-q03"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian b) (08_2b, Feb 2023)"
paper_slug: "alin-slides-08-2b-inverse-matriks-feb-2023"
question_number: 3
question_label: "Contoh: matriks ortogonal"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-08-2b-inverse-matriks-feb-2023-q03.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/08_2b Inverse Matriks Feb 2023.pptx (slide 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Matriks ortogonal.

Definisi 2.15: Matriks ortogonal. Matriks $A$ ortogonal jika dan hanya jika $A^T = A^{-1}$.

Contoh: matriks ortogonal.
$$A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad B = \begin{pmatrix} \frac{1}{2}\sqrt{2} & -\frac{1}{2}\sqrt{2} \\ \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix}.$$

Tentukan $A^T$, $A^{-1}$, $B^T$, dan $B^{-1}$, lalu periksa apakah $A$ dan $B$ ortogonal.

## Hint

For a square matrix, transpose swaps rows and columns. A matrix is orthogonal exactly when its transpose equals its inverse, which you can check by multiplying $A$ with $A^T$ and seeing whether you get the identity.

## Solution

Transposing swaps rows and columns:
$$A^T = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}, \qquad B^T = \begin{pmatrix} \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \\ -\frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix}.$$

Since $\det(A) = 0 \cdot 0 - (-1) \cdot 1 = 1$,
$$A^{-1} = \frac{1}{1}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = A^T.$$

Since $\det(B) = \frac{1}{2} + \frac{1}{2} = 1$,
$$B^{-1} = \begin{pmatrix} \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \\ -\frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix} = B^T.$$

Both matrices satisfy $A^T = A^{-1}$ and $B^T = B^{-1}$, so both are orthogonal. Equivalently,
$$A A^T = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \qquad B B^T = \begin{pmatrix} \frac{1}{2}\sqrt{2} & -\frac{1}{2}\sqrt{2} \\ \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix}\begin{pmatrix} \frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \\ -\frac{1}{2}\sqrt{2} & \frac{1}{2}\sqrt{2} \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}.$$
