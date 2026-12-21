---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.5, Exercise Set 10.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es105"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q38.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 583 / book p. 569)"
rubric_files: []
has_diagram: false
---

## Problem

T1. A graph having $n$ vertices such that every vertex is connected to every other vertex has a vertex matrix given by
$$M_n = \begin{bmatrix} 0 & 1 & 1 & 1 & 1 & \cdots & 1 \\ 1 & 0 & 1 & 1 & 1 & \cdots & 1 \\ 1 & 1 & 0 & 1 & 1 & \cdots & 1 \\ 1 & 1 & 1 & 0 & 1 & \cdots & 1 \\ 1 & 1 & 1 & 1 & 0 & \cdots & 1 \\ \vdots & \vdots & \vdots & \vdots & \vdots & \ddots & \vdots \\ 1 & 1 & 1 & 1 & 1 & \cdots & 0 \end{bmatrix}.$$
In this problem we develop a formula for $M_n^k$ whose $(i,j)$-th entry equals the number of $k$-step connections from $P_i$ to $P_j$.

(a) Use a computer to compute the eight matrices $M_n^k$ for $n = 2, 3$ and for $k = 2, 3, 4, 5$.

(b) Use the results in part (a) and symmetry arguments to show that $M_n^k$ can be written as
$$M_n^k = \begin{bmatrix} \alpha_k & \beta_k & \beta_k & \cdots & \beta_k \\ \beta_k & \alpha_k & \beta_k & \cdots & \beta_k \\ \beta_k & \beta_k & \alpha_k & \cdots & \beta_k \\ \vdots & \vdots & \vdots & \ddots & \vdots \\ \beta_k & \beta_k & \beta_k & \cdots & \alpha_k \end{bmatrix}.$$

(c) Using the fact that $M_n^k = M_nM_n^{k-1}$, show that
$$\begin{bmatrix} \alpha_k \\ \beta_k \end{bmatrix} = \begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}\begin{bmatrix} \alpha_{k-1} \\ \beta_{k-1} \end{bmatrix}$$
with
$$\begin{bmatrix} \alpha_1 \\ \beta_1 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

(d) Using part (c), show that
$$\begin{bmatrix} \alpha_k \\ \beta_k \end{bmatrix} = \begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}^{k-1}\begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

(e) Use the methods of Section 5.2 to compute
$$\begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}^{k-1}$$
and thereby obtain expressions for $\alpha_k$ and $\beta_k$, and eventually show that
$$M_n^k = \frac{(n-1)^k - (-1)^k}{n}U_n + (-1)^kI_n$$
where $U_n$ is the $n \times n$ matrix all of whose entries are ones and $I_n$ is the $n \times n$ identity matrix.

(f) Show that for $n > 2$, all vertices for these directed graphs belong to cliques.

## Hint

For (c), count the walks of length $k$ from $P_i$ to $P_j$ by splitting off the last step. For (e), the matrix $\begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}$ has eigenvalues $n-1$ and $-1$.

## Solution

(a) For $n = 2$, $M_2 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, so
$$M_2^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad M_2^3 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad M_2^4 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}, \quad M_2^5 = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}.$$
For $n = 3$, $M_3 = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 0 & 1 \\ 1 & 1 & 0 \end{bmatrix}$ and
$$M_3^2 = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{bmatrix}, \quad M_3^3 = \begin{bmatrix} 2 & 3 & 3 \\ 3 & 2 & 3 \\ 3 & 3 & 2 \end{bmatrix}, \quad M_3^4 = \begin{bmatrix} 6 & 5 & 5 \\ 5 & 6 & 5 \\ 5 & 5 & 6 \end{bmatrix}, \quad M_3^5 = \begin{bmatrix} 10 & 11 & 11 \\ 11 & 10 & 11 \\ 11 & 11 & 10 \end{bmatrix}.$$
In every case the diagonal entries are equal and the off-diagonal entries are equal.

(b) Relabeling the vertices is a symmetry of the complete graph, so the $(i,j)$ entry of $M_n^k$ depends only on whether $i = j$. Hence $M_n^k$ has the displayed form with diagonal entry $\alpha_k$ and off-diagonal entry $\beta_k$.

(c) Since $M_n^k = M_nM_n^{k-1}$, and row $i$ of $M_n$ has a $1$ in every column except $i$,
$$\alpha_k = (M_n^k)_{ii} = \sum_{l \ne i}(M_n^{k-1})_{li} = (n-1)\beta_{k-1},$$
because every off-diagonal entry of $M_n^{k-1}$ is $\beta_{k-1}$. For $j \ne i$,
$$\beta_k = (M_n^k)_{ij} = \sum_{l \ne i}(M_n^{k-1})_{lj} = \alpha_{k-1} + (n-2)\beta_{k-1},$$
because the sum includes $l = j$ (giving $\alpha_{k-1}$) and $n-2$ other indices. Together with $\alpha_1 = 0$ and $\beta_1 = 1$ (the entries of $M_n$), this is the displayed recurrence.

(d) Applying the recurrence $k-1$ times,
$$\begin{bmatrix} \alpha_k \\ \beta_k \end{bmatrix} = \begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}^{k-1}\begin{bmatrix} \alpha_1 \\ \beta_1 \end{bmatrix} = \begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}^{k-1}\begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

(e) The eigenvalues of $B = \begin{bmatrix} 0 & n-1 \\ 1 & n-2 \end{bmatrix}$ satisfy $\lambda^2 - (n-2)\lambda - (n-1) = 0$, so they are $\lambda_1 = n-1$ and $\lambda_2 = -1$. Equivalently, $\beta_k$ satisfies the recurrence $\beta_k = (n-2)\beta_{k-1} + (n-1)\beta_{k-2}$ with general solution
$$\beta_k = A(n-1)^{k-1} + C(-1)^{k-1}.$$
The values $\beta_1 = 1$ and $\beta_2 = n-2$ give $A = \frac{n-1}{n}$ and $C = \frac{1}{n}$, so
$$\beta_k = \frac{(n-1)^k - (-1)^k}{n}, \qquad \alpha_k = \beta_k + (-1)^k = \frac{(n-1)^k - (-1)^k}{n} + (-1)^k.$$
Therefore
$$M_n^k = \beta_kU_n + (\alpha_k - \beta_k)I_n = \frac{(n-1)^k - (-1)^k}{n}U_n + (-1)^kI_n.$$

(f) For $n > 2$ every pair of vertices is mutually connected, so $S = M_n$. The diagonal entry of $S^3$ is $\alpha_3 = \frac{(n-1)^3 + 1}{n} - 1$, which is nonzero for $n > 2$. By Theorem 10.5.2 every vertex belongs to a clique, namely the whole vertex set (which is maximal and has at least three vertices).
