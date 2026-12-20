---
id: "alin-npc-lk-05-q01"
course: "alin"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 5 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-05"
question_number: 1
question_label: "A1"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/LK/LK5 (optional)/LK5_TL_Mei2026.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Buktikan bahwa fungsi berikut ini merupakan transformasi linear.

a. $H: \mathbb{R}^{2} \to \mathbb{R}^{3}$ dengan $H\left(\begin{bmatrix} x_{1} \\ x_{2} \end{bmatrix}\right) = \begin{bmatrix} 2x_{1} - x_{2} \\ 5x_{1} \\ x_{1} + 4x_{2} \end{bmatrix}$

b. $T: \mathbb{R}^{3} \to \mathbb{R}^{3}$ dengan $T\left(\begin{bmatrix} a \\ b \\ c \end{bmatrix}\right) = \begin{pmatrix} 2a \\ b + c \\ 0 \end{pmatrix}$

## Hint

A map is a linear transformation when it preserves addition and scalar multiplication. Both maps are built from linear combinations of the input coordinates, so writing each one as a matrix product gives a short proof.

## Solution

A function $F: U \to V$ between vector spaces is linear when $F(u + w) = F(u) + F(w)$ and $F(ku) = kF(u)$ for all $u, w \in U$ and $k \in \mathbb{R}$.

**a.** Let $u = (u_1, u_2)$, $w = (w_1, w_2)$ and $k \in \mathbb{R}$. Then

$$H(u + w) = \begin{bmatrix} 2(u_1 + w_1) - (u_2 + w_2) \\ 5(u_1 + w_1) \\ (u_1 + w_1) + 4(u_2 + w_2) \end{bmatrix} = \begin{bmatrix} 2u_1 - u_2 \\ 5u_1 \\ u_1 + 4u_2 \end{bmatrix} + \begin{bmatrix} 2w_1 - w_2 \\ 5w_1 \\ w_1 + 4w_2 \end{bmatrix} = H(u) + H(w),$$

and

$$H(ku) = \begin{bmatrix} 2ku_1 - ku_2 \\ 5ku_1 \\ ku_1 + 4ku_2 \end{bmatrix} = k\begin{bmatrix} 2u_1 - u_2 \\ 5u_1 \\ u_1 + 4u_2 \end{bmatrix} = kH(u).$$

So $H$ is linear. Equivalently, $H(x) = Mx$ with $M = \begin{bmatrix} 2 & -1 \\ 5 & 0 \\ 1 & 4 \end{bmatrix}$, and every map of the form $x \mapsto Mx$ is linear.

**b.** For $x = (a,b,c)$ and $y = (a',b',c')$,

$$T(x + y) = \begin{pmatrix} 2(a + a') \\ (b + b') + (c + c') \\ 0 \end{pmatrix} = \begin{pmatrix} 2a \\ b + c \\ 0 \end{pmatrix} + \begin{pmatrix} 2a' \\ b' + c' \\ 0 \end{pmatrix} = T(x) + T(y),$$

$$T(kx) = \begin{pmatrix} 2ka \\ kb + kc \\ 0 \end{pmatrix} = k\begin{pmatrix} 2a \\ b + c \\ 0 \end{pmatrix} = kT(x).$$

So $T$ is linear. Equivalently $T(x) = Nx$ with $N = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.
