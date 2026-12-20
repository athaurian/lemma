---
id: "alin-npc-lk-05-q18"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Ruang Hasil Kali Dalam (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05-rhkd"
question_number: 1
question_label: "B1"
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-npc-lk-05-q18.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK5/LK05_RHKD_Rev01_Nov2025.pdf (p. 2)"
rubric_files: []
has_diagram: false
---

## Problem

Jelaskan syarat suatu himpunan membentuk basis orthonormal, kemudian tentukan apakah himpunan-himpunan berikut termasuk basis orthonormal pada ruang Euclid $\mathbb{R}^{3}$

a. $A = \{(1,0,0), (0,-1,0), (0,0,-1)\}$

b. $B = \{(1,0,0), (0,-\frac{1}{\sqrt{3}},\frac{1}{\sqrt{3}}), (0,0,1)\}$

c. $C = \{(0,0,-1), (\frac{1}{\sqrt{3}},-\frac{1}{\sqrt{3}},\frac{1}{\sqrt{3}}), (\frac{1}{\sqrt{3}},\frac{1}{\sqrt{3}},0)\}$

## Hint

A basis is orthonormal when its vectors are pairwise orthogonal and each has length 1. Compute every dot product and norm, and remember that three vectors in $\mathbb{R}^{3}$ form a basis when they are independent.

## Solution

**Syarat.** A set $\{u_{1}, \ldots, u_{k}\}$ in an inner product space $V$ is an orthonormal basis when:

1. it is a basis of $V$, that is, it is linearly independent and spans $V$.
2. it is orthogonal: $\langle u_{i}, u_{j} \rangle = 0$ for every $i \neq j$.
3. every vector is a unit vector: $\|u_{i}\| = 1$ for every $i$.

Each set below contains 3 vectors in $\mathbb{R}^{3}$, so it is a basis exactly when its vectors are linearly independent, which for an orthogonal set of nonzero vectors is automatic.

**a. $A$.** All pairwise dot products are zero, and each vector has norm 1. Also $\det\begin{bmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & -1 \end{bmatrix} = 1 \neq 0$, so $A$ is a basis. Hence $A$ **is** an orthonormal basis.

**b. $B$.** The second vector has norm $\sqrt{\frac{1}{3} + \frac{1}{3}} = \sqrt{\frac{2}{3}} \neq 1$, and its dot product with $(0,0,1)$ is $\frac{1}{\sqrt{3}} \neq 0$. The set is a basis ($\det = -\frac{1}{\sqrt{3}} \neq 0$) but **not** orthonormal.

**c. $C$.** The third vector has norm $\sqrt{\frac{1}{3} + \frac{1}{3}} = \sqrt{\frac{2}{3}} \neq 1$, and $(0,0,-1) \cdot (\frac{1}{\sqrt{3}},-\frac{1}{\sqrt{3}},\frac{1}{\sqrt{3}}) = -\frac{1}{\sqrt{3}} \neq 0$. The set is a basis ($\det = -\frac{2}{3} \neq 0$) but **not** orthonormal.

Only $A$ is an orthonormal basis.
