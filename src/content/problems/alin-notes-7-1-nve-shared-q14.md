---
id: "alin-notes-7-1-nve-shared-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 7.1 Nilai dan Vektor Eigen"
paper_slug: "alin-notes-7-1-nve-shared"
question_number: 14
question_label: "Latihan: Menentukan ruang eigen"
points: null
language: "id"
topics:
  - "eigenvalues-and-eigenvectors"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/7.1 NVE shared.pdf (p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

Latihan: Menentukan ruang eigen

a. Apa hubungan ruang eigen $E_{\lambda}$ dengan ruang Null$(A - \lambda I)$

b. Apakah setiap elemen ruang eigen merupakan vektor eigen?

## Hint

Write the defining condition of $E_{\lambda}$ as a homogeneous system.

## Solution

**a.** By definition $E_\lambda = \{x : Ax = \lambda x\}$. Rewriting,

$$Ax = \lambda x \iff (A - \lambda I)x = 0 \iff x \in \operatorname{Null}(A - \lambda I).$$

Hence $E_\lambda = \operatorname{Null}(A - \lambda I)$: the eigenspace is exactly the null space of $A - \lambda I$.

**b.** Every nonzero element of $E_\lambda$ is an eigenvector, since $x \neq 0$ and $Ax = \lambda x$. The zero vector also belongs to $E_\lambda$ (a subspace always contains $0$) but is not an eigenvector by definition. So the set of eigenvectors is $E_\lambda \setminus \{0\}$, not all of $E_\lambda$.
