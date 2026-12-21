---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.7 (Leontief Economic Models)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-ex107"
question_number: 10
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0601-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 601 / book p. 587)"
rubric_files: []
has_diagram: false
---

## Problem

Consider a sequence of exchange matrices $E_2, E_3, E_4, E_5, \ldots, E_n$, where
$$E_2 = \begin{bmatrix} 0 & 1/2 \\ 1 & 1/2 \end{bmatrix}, \qquad E_3 = \begin{bmatrix} 0 & 1/2 & 1/3 \\ 1 & 0 & 1/3 \\ 0 & 1/2 & 1/3 \end{bmatrix},$$
$$E_4 = \begin{bmatrix} 0 & 1/2 & 1/3 & 1/4 \\ 1 & 0 & 1/3 & 1/4 \\ 0 & 1/2 & 0 & 1/4 \\ 0 & 0 & 1/3 & 1/4 \end{bmatrix}, \qquad E_5 = \begin{bmatrix} 0 & 1/2 & 1/3 & 1/4 & 1/5 \\ 1 & 0 & 1/3 & 1/4 & 1/5 \\ 0 & 1/2 & 0 & 1/4 & 1/5 \\ 0 & 0 & 1/3 & 0 & 1/5 \\ 0 & 0 & 0 & 1/4 & 1/5 \end{bmatrix},$$
and so on. Use a computer to show that $E_2^2 > 0_2$, $E_3^3 > 0_3$, $E_4^4 > 0_4$, $E_5^5 > 0_5$, and make the conjecture that although $E_n^n > 0_n$ is true, $E_n^k > 0_n$ is not true for $k = 1, 2, 3, \ldots, n - 1$. Next, use a computer to determine the vectors $p_n$ such that $E_np_n = p_n$ (for $n = 2, 3, 4, 5, 6$), and then see if you can discover a pattern that would allow you to compute $p_{n+1}$ easily from $p_n$. Test your discovery by first constructing $p_8$ from
$$p_7 = \begin{bmatrix} 2520 \\ 3360 \\ 1890 \\ 672 \\ 175 \\ 36 \\ 7 \end{bmatrix}$$
and then checking to see whether $E_8p_8 = p_8$.

## Hint

Write down the general $E_n$: in column $j < n$ the entry $1/j$ sits in rows $1, \ldots, j-1$ and $j+1$, while the last column has $1/n$ in every row. Compute the steady-state vectors for small $n$ and compare consecutive ones.

## Solution

**The general matrix.** Reading off the four displayed matrices, $E_n$ is $n \times n$ with
$$(E_n)_{ij} = \begin{cases} 1/j, & i < j \text{ or } i = j + 1, \\ 0, & i = j, \\ 0, & \text{otherwise}, \end{cases} \qquad \text{for } j < n,$$
and $(E_n)_{in} = 1/n$ for every $i$. Each column sums to $1$: for $j < n$ there are exactly $j$ entries equal to $1/j$, and the last column has $n$ entries equal to $1/n$.

**Positivity of the powers.** Interpret $E_n$ as the transition matrix of a random walk on the $n$ classes: from class $j < n$ you move to each of the classes $1, \ldots, j-1, j+1$ with probability $1/j$, and from class $n$ you move to every class with probability $1/n$. Class $n$ has a self-loop, so the walk is aperiodic, and it is irreducible because from any class you can eventually reach class $n$ and from class $n$ you can reach any class. An irreducible aperiodic finite chain has $E_n^k > 0$ for all sufficiently large $k$. Direct computation gives
$$E_2^2 > 0_2, \quad E_3^3 > 0_3, \quad E_4^4 > 0_4, \quad E_5^5 > 0_5,$$
while $E_n^k$ has a zero entry for every $k = 1, \ldots, n - 1$ (the diagonal of $E_n$ is zero except at position $(n,n)$). This supports the conjecture that the first exponent with all entries positive is exactly $n$.

**The eigenvectors.** Solving $E_np_n = p_n$ for $n = 2, \ldots, 6$ gives, scaled so that the last entry is $n$,
$$p_2 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}, \quad p_3 = \begin{bmatrix} 3 \\ 4 \\ 3 \end{bmatrix}, \quad p_4 = \begin{bmatrix} 12 \\ 16 \\ 9 \\ 4 \end{bmatrix}, \quad p_5 = \begin{bmatrix} 60 \\ 80 \\ 45 \\ 16 \\ 5 \end{bmatrix}, \quad p_6 = \begin{bmatrix} 360 \\ 480 \\ 270 \\ 96 \\ 25 \\ 6 \end{bmatrix}.$$
The pattern is
$$p_{n+1} = \begin{bmatrix} (n+1)p_{n,1} \\ (n+1)p_{n,2} \\ \vdots \\ (n+1)p_{n,n-1} \\ n^2 \\ n+1 \end{bmatrix},$$
that is, multiply the first $n-1$ entries by $n+1$ and append $n^2$ and $n+1$. Equivalently,
$$p_{n,i} = \frac{n\,(n-1)!\,i^2}{(i+1)\,i!} \text{ for } i < n, \qquad p_{n,n} = n.$$

**Constructing $p_8$ from $p_7$.** Applying the rule to the given $p_7 = [2520, 3360, 1890, 672, 175, 36, 7]^T$ gives
$$p_8 = \begin{bmatrix} 8 \cdot 2520 \\ 8 \cdot 3360 \\ 8 \cdot 1890 \\ 8 \cdot 672 \\ 8 \cdot 175 \\ 8 \cdot 36 \\ 7^2 \\ 8 \end{bmatrix} = \begin{bmatrix} 20160 \\ 26880 \\ 15120 \\ 5376 \\ 1400 \\ 288 \\ 49 \\ 8 \end{bmatrix},$$
and direct multiplication gives $E_8p_8 = p_8$, so the conjectured pattern is correct. The verification script checks the printed matrices, the positivity of the powers, the eigenvector equations and the recurrence.
