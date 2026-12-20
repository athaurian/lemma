---
id: "alin-npc-lk-04-q04"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 4
question_label: "B4"
points: 3
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Jika $A$ dapat didiagonalkan, bagaimana prosedur mendiagonalkan $A$? (atau bagaimana menentukan $P$ dan $D$ sedemikian hingga $A = PDP^{-1}$?)

## Hint

Collect a basis of eigenvectors as the columns of $P$, and put the matching eigenvalues on the diagonal of $D$.

## Solution

If $A$ is an $n \times n$ matrix that can be diagonalized, the procedure is:

1. Compute the characteristic polynomial $\det(A - \lambda I)$ and find all eigenvalues as its roots.
2. For each eigenvalue $\lambda$, find a basis of the eigenspace $E_{\lambda} = Null(A - \lambda I)$ by solving $(A - \lambda I)\mathbf{x} = \mathbf{0}$ and writing the general solution in terms of free variables.
3. Collect the basis vectors. The matrix is diagonalizable exactly when the total number of vectors obtained this way is $n$, that is, when the basis vectors are linearly independent and span $\mathbb{R}^{n}$.
4. Form $P$ with these $n$ eigenvectors as columns, in some order, and form $D$ as the diagonal matrix whose diagonal entries are the eigenvalues in the same order, so column $j$ of $P$ belongs to $D_{jj}$.
5. Since the columns of $P$ are independent, $P$ is invertible, and the relation $AP = PD$ gives $A = PDP^{-1}$.

The order of the columns of $P$ and the diagonal entries of $D$ may be changed as long as they are kept in matching order.
