---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q219"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.3, Exercise Set 6.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es63"
question_number: 49
question_label: "49"
language: "en"
topics:
  - "inner-product-spaces"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q219.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 392 / book p. 378)"
rubric_files: []
has_diagram: false
---

## Problem

Find a $QR$-decomposition of the matrix
$$A = \begin{bmatrix} 1 & 0 & 1 \\ -1 & 1 & 1 \\ 1 & 0 & 1 \\ -1 & 1 & 1 \end{bmatrix}$$

## Hint

Apply the Gram-Schmidt process to the columns. Watch what happens to the third column: if it is a combination of the first two, only two orthonormal vectors are produced.

## Solution

$A$ does not have a $QR$-decomposition in the sense of Theorem 6.3.7. Indeed, let $\mathbf{c}_{1} = (1, -1, 1, -1)$, $\mathbf{c}_{2} = (0, 1, 0, 1)$, and $\mathbf{c}_{3} = (1, 1, 1, 1)$. Since $\mathbf{c}_{3} = \mathbf{c}_{1} + 2\mathbf{c}_{2}$, the columns are linearly dependent and $A$ has rank $2$, so no factorization $A=QR$ with $R$ invertible upper triangular exists.

For completeness, here is the corresponding thin factorization.

Step 1. $\mathbf{v}_{1} = \mathbf{c}_{1} = (1, -1, 1, -1)$, with $\|\mathbf{v}_{1}\|^{2} = 4$.

Step 2. $\mathbf{c}_{2} \cdot \mathbf{v}_{1} = -2$, so
$$\mathbf{v}_{2} = \mathbf{c}_{2} + \frac{1}{2}\mathbf{v}_{1} = \left(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\right),$$
with $\|\mathbf{v}_{2}\|^{2} = 1$.

Step 3. $\mathbf{c}_{3} \cdot \mathbf{v}_{1} = 0$ and $\mathbf{c}_{3} \cdot \mathbf{v}_{2} = 2$, so $\mathbf{v}_{3} = \mathbf{c}_{3} - 2\mathbf{v}_{2} = \mathbf{0}$.

With $\mathbf{q}_{1} = \left(\frac{1}{2}, -\frac{1}{2}, \frac{1}{2}, -\frac{1}{2}\right)$ and $\mathbf{q}_{2} = \left(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}, \frac{1}{2}\right)$, set $Q = \begin{bmatrix} \mathbf{q}_{1} & \mathbf{q}_{2} \end{bmatrix}$ (a $4 \times 2$ matrix). Then
$$R = Q^{T}A = \begin{bmatrix} 2 & -1 & 0 \\ 0 & 1 & 2 \end{bmatrix},$$
so
$$A = \begin{bmatrix} \frac{1}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{1}{2} \\ \frac{1}{2} & \frac{1}{2} \\ -\frac{1}{2} & \frac{1}{2} \end{bmatrix}\begin{bmatrix} 2 & -1 & 0 \\ 0 & 1 & 2 \end{bmatrix}.$$
Because the columns of $A$ are not linearly independent, $R$ is not invertible and Theorem 6.3.7 does not apply to $A$ as printed. The product above is the corresponding thin $QR$ factorization.
