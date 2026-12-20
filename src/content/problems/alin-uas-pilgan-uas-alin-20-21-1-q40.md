---
id: "alin-uas-pilgan-uas-alin-20-21-1-q40"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-pilgan-uas-alin-20-21-1"
question_number: 40
question_label: "40"
points: 1
language: "id"
topics:
  - "vector-spaces"
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: 'Kernel suatu operator linear di Ruang Euclid.'
  - key: "b"
    text: 'Himpunan solusi suatu sistem persamaan linear homogen.'
  - key: "c"
    text: 'Ruang eigen suatu matriks.'
  - key: "d"
    text: 'Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen.'
correct_choice:
  - "d"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Kumpulan UAS Alin/Pilgan_UAS_Alin_20-21 (1).pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Berikut ini ruang vektor yang merupakan Ruang Null suatu matriks, **kecuali**...

## Hint

A null space is a subspace. Check which set is not a subspace (does it contain the zero vector?).

## Solution

- **a:** the kernel of a linear operator is exactly the null space of its standard matrix.
- **b:** the solution set of a homogeneous system $A\mathbf{x} = \mathbf{0}$ is $\operatorname{Null}(A)$ by definition.
- **c:** an eigenspace is a null space: $E_\lambda = \operatorname{Null}(A - \lambda I)$.
- **d:** the set of eigenvectors for a fixed $\lambda$ does not contain $\mathbf{0}$ and is not closed under addition in general, so it is not a subspace and cannot be a null space. The eigenspace (eigenvectors plus $\mathbf{0}$) is the null space instead.

The answer is **d**.
