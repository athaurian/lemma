---
id: "alin-ik22-lk-05-q04"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 4
question_label: "4"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 3)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan ruang hasil kali dalam $V$ dengan hasil kali dalam $\langle u, v \rangle$, maka:

a. norm/panjang dari vektor $v$ adalah $\|v\| = ...................$

b. jarak antara vektor $u$ dan $v$ adalah $d(u, v) = ...................$

c. cosinus sudut $\alpha$ antara vektor $u$ dan $v$ adalah $\cos \alpha = ...................$

## Hint

Each quantity is built from the inner product alone: a vector's length comes from its inner product with itself, and the angle comes from comparing $u$ and $v$.

## Solution

a. $\|v\| = \sqrt{\langle v, v \rangle}$.

b. $d(u, v) = \|u - v\| = \sqrt{\langle u - v, u - v \rangle}$.

c. $\cos \alpha = \dfrac{\langle u, v \rangle}{\|u\|\,\|v\|}$, for $u \neq 0$ and $v \neq 0$.

The norm is the square root of the inner product of a vector with itself, so it is always a nonnegative real number, and it is zero only for the zero vector. The distance is the norm of the difference, which makes it symmetric and positive between distinct vectors. For the angle, the Cauchy-Schwarz inequality $|\langle u, v \rangle| \le \|u\|\|v\|$ guarantees that the quotient lies in $[-1, 1]$, so it is the cosine of a well-defined angle $\alpha \in [0, \pi]$.