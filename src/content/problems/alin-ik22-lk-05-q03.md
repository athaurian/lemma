---
id: "alin-ik22-lk-05-q03"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 3
question_label: "3"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q03.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan
$$a = A = \begin{bmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \end{bmatrix}, \qquad b = B = \begin{bmatrix} b_{11} & b_{12} & b_{13} \\ b_{21} & b_{22} & b_{23} \end{bmatrix}$$
dan
$$c = C = \begin{bmatrix} c_{11} & c_{12} & c_{13} \\ c_{21} & c_{22} & c_{23} \end{bmatrix}$$
adalah sembarang vektor-vektor di $M_{2 \times 3}$. Berikan contoh hasil kali dalam di $M_{2 \times 3}$ dan berikan contoh matriks yang mempunyai panjang 2.

## Hint

The entries of a $2 \times 3$ matrix form a list of six numbers, so an inner product can add the products of matching entries. For a matrix of length 2, make the sum of the squares of the entries equal to 4.

## Solution

Define
$$\langle A, B \rangle = \sum_{i=1}^{2}\sum_{j=1}^{3} a_{ij}b_{ij} = \operatorname{tr}(A^{T}B),$$
the Frobenius inner product. It satisfies the axioms.

- Positive definiteness: $\langle A, A \rangle = \sum_{i,j} a_{ij}^2 \ge 0$, and the sum is zero only when every $a_{ij} = 0$, that is $A = 0$.
- Symmetry: each term $a_{ij}b_{ij}$ equals $b_{ij}a_{ij}$.
- Additivity and homogeneity: the sum distributes over $(a_{ij} + b_{ij})c_{ij}$ and over $(ka_{ij})b_{ij}$.

A matrix of length 2 is
$$A = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \qquad \|A\| = \sqrt{2^2} = 2.$$
Another example is $\begin{bmatrix} 1 & 0 & 0 \\ 0 & \sqrt{3} & 0 \end{bmatrix}$, whose length is $\sqrt{1 + 3} = 2$.