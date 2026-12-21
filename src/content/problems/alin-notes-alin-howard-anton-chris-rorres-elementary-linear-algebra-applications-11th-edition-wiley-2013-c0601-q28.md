---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.10 (Equilibrium Temperature Distributions)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex1010"
question_number: 5
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF pp. 626-627 / book pp. 612-613)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that we have the square region described by
$$R = \{(x, y) \mid 0 \le x \le 1,\ 0 \le y \le 1\}$$
and suppose that the equilibrium temperature distribution $u(x, y)$ along the boundary is given by $u(x, 0) = T_B$, $u(x, 1) = T_T$, $u(0, y) = T_L$, and $u(1, y) = T_R$. Suppose next that this region is partitioned into an $(n+1) \times (n+1)$ mesh using
$$x_i = \frac{i}{n} \quad \text{and} \quad y_j = \frac{j}{n}$$
for $i = 0, 1, 2, \ldots, n$ and $j = 0, 1, 2, \ldots, n$. If the temperatures of the interior mesh points are labeled by
$$u_{i,j} = u(x_i, y_j) = u(i/n, j/n)$$
then show that
$$u_{i,j} = \frac{1}{4}(u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1})$$
for $i = 1, 2, 3, \ldots, n-1$ and $j = 1, 2, 3, \ldots, n-1$. To handle the boundary points, define
$$u_{0,j} = T_L, \quad u_{n,j} = T_R, \quad u_{i,0} = T_B, \quad \text{and} \quad u_{i,n} = T_T$$
for $i = 1, 2, 3, \ldots, n-1$ and $j = 1, 2, 3, \ldots, n-1$. Next let
$$F_{n+1} = \begin{bmatrix} 0 & I_n \\ 1 & 0 \end{bmatrix}$$
be the $(n+1) \times (n+1)$ matrix with the $n \times n$ identity matrix in the upper right-hand corner, a one in the lower left-hand corner, and zeros everywhere else. For example,
$$F_3 = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}, \quad F_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$
$$F_4 = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{bmatrix}, \qquad F_5 = \begin{bmatrix} 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 & 0 \end{bmatrix}$$
and so on. By defining the $(n+1) \times (n+1)$ matrix
$$M_{n+1} = F_{n+1} + F_{n+1}^T$$
show that if $U_{n+1}$ is the $(n+1) \times (n+1)$ matrix with entries $u_{ij}$, then the set of equations
$$u_{i,j} = \frac{1}{4}(u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1})$$
for $i = 1, 2, 3, \ldots, n-1$ and $j = 1, 2, 3, \ldots, n-1$ can be written as the matrix equation
$$U_{n+1} = \frac{1}{4}(M_{n+1}U_{n+1} + U_{n+1}M_{n+1})$$
where we consider only those elements of $U_{n+1}$ with $i = 1, 2, 3, \ldots, n-1$ and $j = 1, 2, 3, \ldots, n-1$.

## Hint

Compute the entries of $F_{n+1}U$ and $F_{n+1}^TU$: multiplication by $F_{n+1}$ shifts each column up one position cyclically, and multiplication by $F_{n+1}^T$ shifts it down one.

## Solution

The first equation is the discrete mean-value property (Theorem 10.10.2) applied at the interior mesh point $(i, j)$: the temperature there is approximately the average of the temperatures at the four neighboring mesh points.

For the matrix form, index $U = U_{n+1}$ by $0 \le i, j \le n$, with $i$ the $x$-index and $j$ the $y$-index. The matrix $F = F_{n+1}$ has a $1$ in position $(i, i+1)$ for $0 \le i \le n-1$ and in position $(n, 0)$. Therefore
$$(FU)_{i,j} = U_{i+1,j} \text{ for } 0 \le i \le n-1, \qquad (FU)_{n,j} = U_{0,j},$$
that is, $F$ shifts the rows cyclically upward. Similarly $F^T$ shifts the rows cyclically downward:
$$(F^TU)_{i,j} = U_{i-1,j} \text{ for } 1 \le i \le n, \qquad (F^TU)_{0,j} = U_{n,j}.$$
Adding the two,
$$(M_{n+1}U)_{i,j} = ((F + F^T)U)_{i,j} = U_{i-1,j} + U_{i+1,j}$$
whenever $1 \le i \le n-1$.

The same computation on the right, with $U F$ shifting columns and $U F^T$ shifting them back, gives
$$(UM_{n+1})_{i,j} = U_{i,j-1} + U_{i,j+1}$$
whenever $1 \le j \le n-1$.

Combining the two for an interior index pair,
$$\left(\frac{1}{4}(M_{n+1}U_{n+1} + U_{n+1}M_{n+1})\right)_{i,j} = \frac{1}{4}(u_{i-1,j} + u_{i+1,j} + u_{i,j-1} + u_{i,j+1}) = u_{i,j},$$
because at interior points all four neighbors are also entries of $U_{n+1}$ (for $i = 1$ or $j = 1$ the neighbor is on the boundary row or column, whose entries were defined as $T_L, T_B$, and so on). This is exactly the matrix equation restricted to the interior elements.
