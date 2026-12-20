---
id: "alin-worksheet-npc-asistensi-8-aljabar-linear-q04"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi 8 Aljabar Linear (20 November 2025)"
paper_slug: "alin-worksheet-npc-asistensi-8-aljabar-linear"
question_number: 4
question_label: "Latihan Soal 4"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2025／2026 Ganjil/Asistensi 8 Aljabar Linear.pdf (p. 18)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Academic year and term are not printed on the slides. They follow the printed date (20 November 2025) and the source folder (2025/2026 Ganjil)."
---

## Problem

Diketahui $\lambda$ adalah salah satu nilai Eigen dari $A$ dan $v$ adalah vektor-vektor Eigen yang bersesuaian dengan $\lambda$.

a) Apakah Ruang Eigen untuk $\lambda$ (yaitu $E_\lambda$) memuat vektor selain vektor Eigen?

b) Jelaskan keterkaitan antara Ruang Eigen untuk $\lambda$ (yaitu $E_\lambda$) dan Null$(A)$.

## Hint

An eigenvector is required to be nonzero, but an eigenspace is a null space, and null spaces are subspaces. Then compare the defining equations of $E_\lambda$ and of Null$(A)$.

## Solution

Throughout, $\lambda$ is an eigenvalue of $A$ and

$$E_\lambda = \{ x : (A - \lambda I)x = 0 \} = \operatorname{Null}(A - \lambda I).$$

**a)** Yes, $E_\lambda$ contains a vector that is not an eigenvector, namely the zero vector $0$. An eigenvector is by definition nonzero, while $E_\lambda$ is a subspace, so it always contains $0$. Every nonzero vector of $E_\lambda$ is an eigenvector for $\lambda$.

**b)** The eigenspace is exactly the null space of the shifted matrix:

$$E_\lambda = \operatorname{Null}(A - \lambda I).$$

So $E_\lambda$ equals $\operatorname{Null}(A)$ precisely when $\lambda = 0$, because $E_0 = \operatorname{Null}(A - 0I) = \operatorname{Null}(A)$. For $\lambda \neq 0$: if $x \in E_\lambda \cap \operatorname{Null}(A)$ then $Ax = \lambda x$ and $Ax = 0$, so $\lambda x = 0$, which gives $x = 0$. The intersection is only the zero vector.