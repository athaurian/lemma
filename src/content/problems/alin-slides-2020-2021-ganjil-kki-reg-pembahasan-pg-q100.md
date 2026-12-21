---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q100"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Pilihan Ganda UAS Aljabar Linear Ganjil 2020/2021"
paper_slug: "alin-uas-2020-reg-pg"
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
correct_choice: "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 33)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Attempt marking: d is selected and highlighted."
---

## Problem

Berikut ini ruang vektor yang merupakan Ruang Null suatu matriks, **kecuali**...

a. Kernel suatu operator linear di Ruang Euclid.

b. Himpunan solusi suatu sistem persamaan linear homogen.

c. Ruang eigen suatu matriks.

d. Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen.

## Hint

A null space is closed under addition and scalar multiplication, so it must contain the zero vector.

## Solution

- a. The kernel of a linear operator is the null space of its matrix.
- b. The solution set of a homogeneous system is $\operatorname{Null}(A)$.
- c. The eigenspace $E_{\lambda} = \operatorname{Null}(A - \lambda I)$ is a null space.
- d. is not a vector space: the zero vector is not an eigenvector, so the set of eigenvectors for one eigenvalue is not closed under multiplication by 0 and does not contain the origin. Its span, the eigenspace, is a vector space.

The answer is **d**.
