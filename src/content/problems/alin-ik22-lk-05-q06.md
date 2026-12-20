---
id: "alin-ik22-lk-05-q06"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 6
question_label: "6"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (pp. 3-4)"
rubric_files: []
has_diagram: false
---

## Problem

Ortogonalitas dua vektor

a. Dua vektor saling ortogonal jika dan hanya jika .............................

b. Apakah vektor nol ortogonal dengan diri sendiri? Jelaskan.

c. Apakah vektor nol sejajar dengan diri sendiri? Jelaskan.

## Hint

Orthogonality is a statement about the inner product being zero. For the zero vector, use the fact that $0 = 0 \cdot v$ and the linearity of the inner product.

## Solution

a. Two vectors $u$ and $v$ are orthogonal if and only if $\langle u, v \rangle = 0$. In the Euclidean case this is $u \cdot v = 0$, which means one of them is zero or the angle between them is $90^\circ$.

b. Yes. The zero vector is orthogonal to every vector, including itself:
$$\langle 0, 0 \rangle = \left\langle 0 \cdot v, 0 \right\rangle = 0 \cdot \langle v, 0 \rangle = 0.$$
So $\langle 0, 0 \rangle = 0$, which is exactly the orthogonality condition. Note that this does not contradict positive definiteness: the axiom says $\langle v, v \rangle = 0$ only for $v = 0$, and here the vector is the zero vector.

c. Yes, under the usual definition that $u$ and $v$ are parallel when $u = kv$ or $v = ku$ for some scalar $k$. For the zero vector, $0 = 0 \cdot v$ holds for every $v$, so the zero vector is parallel to every vector, in particular to itself. Some texts define parallel only for nonzero vectors, since the zero vector has no direction, and under that convention the question does not apply. With the scalar-multiple definition the answer is yes.