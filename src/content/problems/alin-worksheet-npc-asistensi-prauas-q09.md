---
id: "alin-worksheet-npc-asistensi-prauas-q09"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Asistensi PraUAS Aljabar Linear"
paper_slug: "alin-worksheet-npc-asistensi-prauas"
question_number: 9
question_label: "Slide 17"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "mcq"
choices:
  - key: "a"
    text: 'Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen'
  - key: "b"
    text: 'Kernel suatu operator linear di Ruang Euclid'
  - key: "c"
    text: 'Himpunan solusi suatu sistem persamaan linear homogen'
  - key: "d"
    text: 'Ruang eigen suatu matriks'
correct_choice: "a"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi PraUAS.pdf (pp. 17-18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Canva slide deck with the official answer printed on the following slide. The deck itself is the answer key, and no separate rubric file exists."
  - "Academic year and term are not printed on the slides. They are taken from the archive folder 'Asistensi 2024／2025 Genap'."
---

## Problem

Berikut ini ruang vektor yang merupakan Ruang Null suatu matriks, kecuali...

a. Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen

b. Kernel suatu operator linear di Ruang Euclid

c. Himpunan solusi suatu sistem persamaan linear homogen

d. Ruang eigen suatu matriks

## Hint

The null space of a matrix is a subspace, so it must contain the zero vector and be closed under addition and scalar multiplication. Which option describes a set that deliberately excludes the zero vector?

## Solution

**Answer: a.** The null space of an $m \times n$ matrix $A$ is $\text{Null}(A) = \{x \in \mathbb{R}^n : Ax = 0\}$, the solution set of a homogeneous system.

- a: not a null space. The eigenvectors for an eigenvalue $\lambda$ form $\{x : Ax = \lambda x, x \neq 0\}$, which excludes $0$ and is not a subspace (adding $0$ gives the eigenspace).
- b: is one. The kernel of a linear operator on Euclidean space is the null space of its standard matrix.
- c: is one, by definition: the solution set of $Ax = 0$ is exactly $\text{Null}(A)$.
- d: is one. The eigenspace for $\lambda$ is $E_\lambda = \text{Null}(A - \lambda I)$.

## Rubric Notes

Official answer printed on p. 18: Himpunan semua vektor eigen yang bersesuaian dengan suatu nilai eigen.
