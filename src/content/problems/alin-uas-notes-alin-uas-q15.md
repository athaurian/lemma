---
id: "alin-uas-notes-alin-uas-q15"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Notes UAS"
paper_slug: "alin-uas-notes-alin-uas"
question_number: 15
question_label: "Contoh 3"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uas-notes-alin-uas-q15.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/notes alin uas.pdf (pp. 13-14)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints 'PAP^{-1} = D', while its own procedure (step 4) computes 'D = P^{-1}AP'. The solution follows the procedure, so A = P D P^{-1}."
---

## Problem

Contoh 3: mendiagonalisasi matriks. Diberikan matriks $A_{n \times n}$. Akan dicari $P$ sedemikian hingga $PAP^{-1} = D$.
$$A = \begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}$$

## Hint

Find the eigenvalues from $\det(A - \lambda I) = 0$, then one eigenvector for each eigenvalue, and put the eigenvectors as the columns of $P$.

## Solution

**Eigenvalues.** 
$$\det(A - \lambda I) = \begin{vmatrix} 5-\lambda & -6 \\ 3 & -4-\lambda \end{vmatrix} = (5-\lambda)(-4-\lambda) + 18 = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1).$$
So $\lambda_1 = 2$ and $\lambda_2 = -1$.

**Eigenvectors.** For $\lambda_1 = 2$:
$$A - 2I = \begin{bmatrix} 3 & -6 \\ 3 & -6 \end{bmatrix} \sim \begin{bmatrix} 1 & -2 \\ 0 & 0 \end{bmatrix}, \qquad x_1 - 2x_2 = 0,$$
so take $p_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}$. For $\lambda_2 = -1$:
$$A + I = \begin{bmatrix} 6 & -6 \\ 3 & -3 \end{bmatrix} \sim \begin{bmatrix} 1 & -1 \\ 0 & 0 \end{bmatrix}, \qquad x_1 - x_2 = 0,$$
so take $p_2 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$. Both vectors are nonzero and correspond to different eigenvalues, so they are linearly independent.

**Diagonalization.** With $P = [\,p_1 \ p_2\,]$:
$$P = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}, \qquad \det P = 2 - 1 = 1, \qquad P^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}.$$
Then
$$D = P^{-1}AP = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}\begin{bmatrix} 5 & -6 \\ 3 & -4 \end{bmatrix}\begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix} = \begin{bmatrix} 2 & 0 \\ 0 & -1 \end{bmatrix} = \operatorname{diag}(\lambda_1, \lambda_2),$$
equivalently $A = PDP^{-1}$.

The statement as printed reads $PAP^{-1} = D$, which is the same relation with $P$ replaced by $P^{-1}$: since $A = PDP^{-1}$, we get $P^{-1}AP = D$ (the form computed in the procedure), and the printed identity is true with the inverse matrix $P^{-1}$ in place of $P$.