---
id: "alin-npc-lk-04-q02"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Nilai dan Vektor Eigen (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-genap"
question_number: 2
question_label: "B2"
points: 6
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK4/LK4_NVE_Rev01_Mei2026.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Diketahui $\lambda$ adalah salah satu nilai Eigen dari $A$ dan $\mathbf{v}$ adalah vektor-vektor Eigen yang bersesuaian dengan $\lambda$.

a. (3 poin) Apakah Ruang Eigen untuk $\lambda$ (yaitu $E_{\lambda}$) memuat vektor selain vektor Eigen?

b. (3 poin) Jelaskan keterkaitan antara Ruang Eigen untuk $\lambda$ (yaitu $E_{\lambda}$) dan $Null(A)$.

## Hint

The eigenspace is a null space of a shifted matrix, and it always contains the zero vector.

## Solution

a. Yes. The eigenspace is

$$E_{\lambda} = \{\mathbf{x} : A\mathbf{x} = \lambda \mathbf{x}\} = Null(A - \lambda I),$$

which is a subspace, so it always contains the zero vector $\mathbf{0}$. The zero vector is not an eigenvector, since an eigenvector must be nonzero. Every other element of $E_{\lambda}$, that is every nonzero vector, is an eigenvector for $\lambda$. Hence

$$E_{\lambda} = \{\mathbf{0}\} \cup \{\text{eigenvectors for } \lambda\}.$$

b. By definition $E_{\lambda} = Null(A - \lambda I)$, while $Null(A) = E_{0}$ is exactly the eigenspace for the eigenvalue $0$. So $E_{\lambda}$ is the null space of the shifted matrix $A - \lambda I$, and the two spaces coincide when $\lambda = 0$. If $\lambda \neq 0$, then

$$E_{\lambda} \cap Null(A) = \{\mathbf{0}\},$$

because $\mathbf{x}$ in both spaces would satisfy $A\mathbf{x} = \lambda \mathbf{x}$ and $A\mathbf{x} = \mathbf{0}$, hence $\lambda \mathbf{x} = \mathbf{0}$ and $\mathbf{x} = \mathbf{0}$.
