---
id: "alin-npc-lk-04-q21"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 4 - Vektor pada Bidang dan Ruang & Ruang Vektor Umum (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-04-2025-gasal"
question_number: 21
question_label: "B6"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK4 (tidak wajib dikumpulkan)/LK04_VektorRVU_Rev01_Okt2025.pdf (p. 4-5)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Tentukan dan jelaskan apakah subhimpunan $W$ berikut merupakan subruang dari $V$.

a. $W$ merupakan himpunan semua matriks yang berbentuk $\begin{bmatrix} a & 3 \\ 3 & a \end{bmatrix}$ dengan $a \in \mathbb{R}$.
$V = M^{2 \times 2}$

b. $W$ merupakan himpunan semua fungsi yang kontinu pada interval $[a,b]$ dengan $a,b \in \mathbb{R}$.
$V = D_{[a,b]}$

c. $W$ merupakan himpunan semua fungsi polinomial dengan degree paling tinggi 3 ($P^{3}$) pada interval $[a,b]$ dengan $a,b \in \mathbb{R}$.
$V = C_{[a,b]}$

## Hint

Check the zero vector and closure for each part. For (b), decide first whether $W$ is even a subset of $V$.

## Solution

a. **Not a subspace.** The zero matrix is not in $W$: for $a = 0$ the matrix is $\begin{bmatrix} 0 & 3 \\ 3 & 0 \end{bmatrix} \neq \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. Also $W$ is not closed under addition,
$$\begin{bmatrix} a & 3 \\ 3 & a \end{bmatrix} + \begin{bmatrix} b & 3 \\ 3 & b \end{bmatrix} = \begin{bmatrix} a+b & 6 \\ 6 & a+b \end{bmatrix} \notin W,$$
and not closed under scalar multiplication, since $2\begin{bmatrix} a & 3 \\ 3 & a \end{bmatrix}$ has off-diagonal entries $6$, not $3$. So $W$ is not a subspace of $M^{2 \times 2}$.

b. **Not a subspace** (interpreting $D_{[a,b]}$ as the space of functions differentiable on $[a,b]$). Continuous functions need not be differentiable, so $W$ is not even a subset of $V$. For instance $f(x) = |x|$ is continuous on $[-1,1]$ but not differentiable at $x = 0$. Since $W \nsubseteq V$, it cannot be a subspace of $V$. (If $V$ were the space of all functions on $[a,b]$, then $W = C_{[a,b]}$ would be a subspace.)

c. **Yes, a subspace.** Let $W = P^{3}$ be the polynomials of degree at most $3$ on $[a,b]$ and $V = C_{[a,b]}$ the continuous functions. Every polynomial is continuous, so $W \subseteq V$. The zero polynomial has degree at most $3$ (or is the zero element), so $\mathbf{0} \in W$. If $p,q \in W$, then $p + q$ has degree at most $3$, and if $k \in \mathbb{R}$, then $kp$ has degree at most $3$. Hence $W$ is closed under addition and scalar multiplication, so $W$ is a subspace of $V$. In fact $P^{3}$ is a $4$-dimensional space with basis $\{1, x, x^{2}, x^{3}\}$.
