---
id: "alin-ik22-lk-05-q09"
course: "alin"
academic_year: "2022/2023"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam & Penyelesaian Kuadrat Terkecil (Aljabar Linear CSGE602012)"
paper_slug: "alin-ik22-lk-05"
question_number: 9
question_label: "9"
language: "id"
topics:
  - "inner-product-spaces"
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-ik22-lk-05-q09.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Tugas/LK5_RHKD-Mei 2023 rev KMJ_LS.pdf (pp. 5-6)"
rubric_files: []
has_diagram: false
---

## Problem

a. Syarat suatu himpunan membentuk basis ortonormal, yaitu: ……

b. Apakah himpunan berikut merupakan basis ortonormal di ruang Euclid $\mathbb{R}^3$? Jelaskan.
$$A = \{(1,0,0), (0,-1,0), (0,0,-1)\}$$
$$B = \left\{(1,0,0), \left(0, \frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), (0,0,1)\right\}$$
$$C = \left\{(0,0,-1), \left(\frac{1}{\sqrt{2}}, \frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right), \left(\frac{1}{\sqrt{3}}, \frac{1}{\sqrt{3}}, 0\right)\right\}$$

c. Berikan salah satu basis ortonormal di $\mathbb{R}^5$.

## Hint

A basis ortonormal must be a basis and every vector must have length one, with distinct vectors orthogonal. Compute the norms and the pairwise dot products of each set.

## Solution

a. A set $\{u_1, \dots, u_k\}$ is an orthonormal basis of $V$ when it is a basis of $V$ (it spans $V$ and is linearly independent) and
$$\langle u_i, u_j \rangle = \delta_{ij} = \begin{cases} 1 & i = j, \\ 0 & i \neq j, \end{cases}$$
that is, every vector has norm $1$ and distinct vectors are orthogonal.

b. For the three sets in $\mathbb{R}^3$:

**Set $A$.** Yes. All three vectors have norm $1$, and the pairwise dot products are $0$: $(1,0,0) \cdot (0,-1,0) = 0$, $(1,0,0) \cdot (0,0,-1) = 0$, and $(0,-1,0) \cdot (0,0,-1) = 0$. Three orthonormal vectors in a space of dimension $3$ form a basis.

**Set $B$.** No. The vectors are unit vectors, but the second and third are not orthogonal:
$$\left(0, \frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right) \cdot (0,0,1) = \frac{1}{\sqrt{2}} \neq 0.$$

**Set $C$.** No. The second vector has norm
$$\left\|\left(\frac{1}{\sqrt{2}}, \frac{-1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)\right\| = \sqrt{\frac{1}{2} + \frac{1}{2} + \frac{1}{2}} = \sqrt{\frac{3}{2}} \neq 1,$$
and it is not orthogonal to the first vector, since their dot product is $-\frac{1}{\sqrt{2}}$. The third vector has norm $\sqrt{\frac{2}{3}} \neq 1$ as well.

c. The standard basis
$$\{(1,0,0,0,0), (0,1,0,0,0), (0,0,1,0,0), (0,0,0,1,0), (0,0,0,0,1)\}$$
is an orthonormal basis of $\mathbb{R}^5$.