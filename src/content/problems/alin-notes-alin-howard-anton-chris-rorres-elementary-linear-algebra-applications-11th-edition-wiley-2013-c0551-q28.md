---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q28"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 9
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q28.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 574 / book p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Consider the sequence of transition matrices $\{P_2, P_3, P_4, \ldots\}$ with
$$P_2 = \begin{bmatrix} 0 & 1/2 \\ 1 & 1/2 \end{bmatrix}, \qquad P_3 = \begin{bmatrix} 0 & 0 & 1/3 \\ 0 & 1/2 & 1/3 \\ 1 & 1/2 & 1/3 \end{bmatrix}, \qquad P_4 = \begin{bmatrix} 0 & 0 & 0 & 1/4 \\ 0 & 0 & 1/3 & 1/4 \\ 0 & 1/2 & 1/3 & 1/4 \\ 1 & 1/2 & 1/3 & 1/4 \end{bmatrix},$$
$$P_5 = \begin{bmatrix} 0 & 0 & 0 & 0 & 1/5 \\ 0 & 0 & 0 & 1/4 & 1/5 \\ 0 & 0 & 1/3 & 1/4 & 1/5 \\ 0 & 1/2 & 1/3 & 1/4 & 1/5 \\ 1 & 1/2 & 1/3 & 1/4 & 1/5 \end{bmatrix},$$
and so on.

(a) Use a computer to show that each of these four matrices is regular by computing their squares.

(b) Verify Theorem 10.4.2 by computing the 100th power of $P_k$ for $k = 2, 3, 4, 5$. Then make a conjecture as to the limiting value of $P_k^n$ as $n \to \infty$ for all $k = 2, 3, 4, \ldots$.

(c) Verify that the common column $q_k$ of the limiting matrix you found in part (b) satisfies the equation $P_kq_k = q_k$, as required by Theorem 10.4.4.

## Hint

In $P_k$, column $j$ has $j$ nonzero entries, each equal to $1/j$, sitting in the bottom $j$ positions. Guess that the steady-state vector is proportional to $(1, 2, \ldots, k)$ and check $P_kq_k = q_k$.

## Solution

(a) Squaring the four matrices gives matrices with all entries positive:
$$P_2^2 = \begin{bmatrix} 1/2 & 1/4 \\ 1/2 & 3/4 \end{bmatrix}, \qquad P_3^2 = \begin{bmatrix} 1/3 & 1/6 & 1/9 \\ 1/3 & 5/12 & 5/18 \\ 1/3 & 5/12 & 11/18 \end{bmatrix},$$
$$P_4^2 = \begin{bmatrix} 1/4 & 1/8 & 1/12 & 1/16 \\ 1/4 & 7/24 & 7/36 & 7/48 \\ 1/4 & 7/24 & 13/36 & 13/48 \\ 1/4 & 7/24 & 13/36 & 25/48 \end{bmatrix}, \qquad P_5^2 = \begin{bmatrix} 1/5 & 1/10 & 1/15 & 1/20 & 1/25 \\ 1/5 & 9/40 & 3/20 & 9/80 & 9/100 \\ 1/5 & 9/40 & 47/180 & 47/240 & 47/300 \\ 1/5 & 9/40 & 47/180 & 77/240 & 77/300 \\ 1/5 & 9/40 & 47/180 & 77/240 & 137/300 \end{bmatrix}.$$
For instance, the smallest entries of $P_2^2, P_3^2, P_4^2, P_5^2$ are $1/4, 1/9, 1/16, 1/25$, all positive, so each matrix is regular.

(b) Computing $P_k^{100}$ numerically, every column agrees with
$$q_k = \frac{2}{k(k+1)}\begin{bmatrix} 1 \\ 2 \\ \vdots \\ k \end{bmatrix}$$
to far more decimals than displayed. For example, $P_2^{100}$ has both columns equal to $(1/3, 2/3)$ and $P_3^{100}$ has every column equal to $(1/6, 1/3, 1/2)$. Conjecture: $P_k^n \to Q_k$ as $n \to \infty$, where every column of $Q_k$ is $q_k$.

(c) Check $P_kq_k = q_k$. Since column $j$ of $P_k$ has $j$ entries equal to $1/j$ in the bottom $j$ positions, the $i$th entry of $P_kq_k$ is
$$\sum_{j:\, i > k-j} \frac{1}{j} \cdot \frac{2j}{k(k+1)} = \frac{2}{k(k+1)}\sum_{j \ge k-i+1} 1 = \frac{2(k - (k-i))}{k(k+1)} = \frac{2i}{k(k+1)} = (q_k)_i.$$
So $P_kq_k = q_k$, and by Theorem 10.4.4 this is the steady-state vector.
