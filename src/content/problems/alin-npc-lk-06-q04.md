---
id: "alin-npc-lk-06-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 6 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-06"
question_number: 4
question_label: "B4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK6/LK06_NVE_Rev01_Nov2025.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Jika $A$ dapat didiagonalkan, bagaimana prosedur mendiagonalkan $A$? (atau bagaimana menemukan $P$ dan $D$ sedemikian hingga $A = PDP^{-1}$?)

## Hint

Collect a full set of linearly independent eigenvectors as columns of $P$. The matching eigenvalues go on the diagonal of $D$.

## Solution

If $A$ is diagonalizable, there is a basis of $\mathbb{R}^n$ made of eigenvectors of $A$. The procedure to find $P$ and $D$ is:

1. Compute the characteristic polynomial $\det(A - \lambda I)$ and its roots: the distinct eigenvalues $\lambda_1, \dots, \lambda_k$ with algebraic multiplicities $m_1, \dots, m_k$, where $m_1 + \cdots + m_k = n$.
2. For each $\lambda_i$, solve $(A - \lambda_i I)\mathbf{x} = \mathbf{0}$ and find a basis of the eigenspace $E_{\lambda_i} = \operatorname{Null}(A - \lambda_i I)$. Its size is the geometric multiplicity $g_i$.
3. Check $g_i = m_i$ for every $i$ (equivalently, collect $n$ independent eigenvectors in total). If some $g_i < m_i$, $A$ is not diagonalizable.
4. Put the $n$ eigenvectors as the columns of $P$, and put the matching eigenvalues on the diagonal of $D$ in the same order: if the $j$-th column of $P$ is an eigenvector for $\lambda$, then $D_{jj} = \lambda$.
5. Then $AP = PD$, so $A = PDP^{-1}$ (equivalently $P^{-1}AP = D$).

The order of the columns of $P$ and of the diagonal entries of $D$ must be the same.
