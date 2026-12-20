---
id: "alin-notes-7-2b-diagonalisasi-nov-25-q01"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.2b Diagonalisasi (lanjutan)"
paper_slug: "alin-notes-7-2b-diagonalisasi-nov-25"
question_number: 1
question_label: "29"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.2b Diagonalisasi Nov 25.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

29. Apa syarat $A$ dapat didiagonalkan?

## Hint

An eigenvector basis is the bridge to a diagonal form: a matrix is diagonalizable exactly when it has enough independent eigenvectors to fill the whole space.

## Solution

A square matrix $A$ of order $n$ is diagonalizable if and only if any of the following equivalent conditions is true.

1. $A = PDP^{-1}$ for an invertible matrix $P$ and a diagonal matrix $D$. The columns of $P$ are eigenvectors of $A$ and the diagonal entries of $D$ are the matching eigenvalues.
2. $\mathbb{R}^n$ has a basis consisting of eigenvectors of $A$.
3. For every eigenvalue $\lambda$ of $A$, the geometric multiplicity equals the algebraic multiplicity, $mg(\lambda) = ma(\lambda)$.
4. The sum of all geometric multiplicities equals the sum of all algebraic multiplicities, and both equal $n$.

For every eigenvalue $\lambda$ the general inequality is

$$1 \le mg(\lambda) \le ma(\lambda),$$

where $mg(\lambda) = \dim(E_\lambda) = \dim(\mathrm{Null}(A - \lambda I))$ and $ma(\lambda)$ is the multiplicity of $\lambda$ as a root of the characteristic polynomial. A matrix is diagonalizable exactly when $mg(\lambda) = ma(\lambda)$ for every $\lambda$, that is, when every eigenvalue has a full set of eigenvectors.

Why the conditions agree: eigenvectors belonging to distinct eigenvalues are linearly independent, so a basis of each eigenspace $E_\lambda$ together gives $\sum_\lambda mg(\lambda)$ independent eigenvectors. They form a basis of $\mathbb{R}^n$ exactly when the list contains $n$ vectors. Since $\sum_\lambda ma(\lambda) = n$ for a matrix of order $n$, this happens exactly when $mg(\lambda) = ma(\lambda)$ for every $\lambda$. And such a basis exists exactly when $A = PDP^{-1}$, with $P$ the matrix whose columns are the basis vectors and $D$ the diagonal matrix of eigenvalues.
