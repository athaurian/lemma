---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q15"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 15
question_label: "15"
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q15.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
---

## Problem

Tentukan semua nilai eigen untuk matriks $A$, tentukan hasil diagonalisasi dan matriks yang mendiagonalisasi $A$. tentukan nilai-nilai eigen untuk $A^{-1}$ dan $A^6$.

$$A = \begin{bmatrix} 4 & 0 & 1 \\ -2 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$$

## Hint

Expand $\det(A - \lambda I)$ along the second column. Once $A = PDP^{-1}$, powers and inverses act on the diagonal entries.

## Solution

**Eigenvalues.** Expanding the characteristic determinant along the second column (only the entry $1 - \lambda$ is nonzero):

$$\det(A - \lambda I) = (1 - \lambda)\left[(4 - \lambda)(1 - \lambda) + 2\right] = (1 - \lambda)(\lambda^2 - 5\lambda + 6) = (1 - \lambda)(\lambda - 2)(\lambda - 3).$$

So the eigenvalues are $\lambda_1 = 1$, $\lambda_2 = 2$, $\lambda_3 = 3$. They are distinct, so $A$ is diagonalizable.

**Eigenvectors.**

- $\lambda = 1$: $A - I = \begin{bmatrix} 3 & 0 & 1 \\ -2 & 0 & 0 \\ -2 & 0 & 0 \end{bmatrix}$ gives $x_1 = 0$, $x_3 = 0$, so $\mathbf{v}_1 = (0, 1, 0)^T$.
- $\lambda = 2$: $A - 2I = \begin{bmatrix} 2 & 0 & 1 \\ -2 & -1 & 0 \\ -2 & 0 & -1 \end{bmatrix}$ gives $x_3 = -2x_1$, $x_2 = -2x_1$, so $\mathbf{v}_2 = (1, -2, -2)^T$.
- $\lambda = 3$: $A - 3I = \begin{bmatrix} 1 & 0 & 1 \\ -2 & -2 & 0 \\ -2 & 0 & -2 \end{bmatrix}$ gives $x_3 = -x_1$, $x_2 = -x_1$, so $\mathbf{v}_3 = (1, -1, -1)^T$.

**Diagonalization.** With

$$P = \begin{bmatrix} 0 & 1 & 1 \\ 1 & -2 & -1 \\ 0 & -2 & -1 \end{bmatrix}, \qquad D = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{bmatrix},$$

we have $A = PDP^{-1}$ (the columns of $P$ are eigenvectors, in the same order as the eigenvalues in $D$).

**Eigenvalues of $A^{-1}$ and $A^6$.** Since $A = PDP^{-1}$ and $A$ is invertible (no zero eigenvalue),

$$A^{-1} = PD^{-1}P^{-1}, \qquad A^6 = PD^6P^{-1}.$$

The eigenvalues are therefore the reciprocal eigenvalues and the sixth powers:

- $A^{-1}$: $1, \tfrac{1}{2}, \tfrac{1}{3}$ (with the same eigenvectors).
- $A^6$: $1^6, 2^6, 3^6$, that is $1, 64, 729$.