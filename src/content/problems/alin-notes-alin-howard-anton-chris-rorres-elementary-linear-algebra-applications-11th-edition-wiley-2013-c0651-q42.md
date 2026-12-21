---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q42"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.14 (Cryptography)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1014"
question_number: 12
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q42.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 676 / book p. 662)"
rubric_files: []
---

## Problem

Two integers that have no common factors (except 1) are said to be **relatively prime**. Given a positive integer $n$, let $S_n=\{a_1,a_2,a_3,\ldots,a_m\}$, where $a_1<a_2<a_3<\cdots<a_m$, be the set of all positive integers less than $n$ and relatively prime to $n$. For example, if $n=9$, then
$$S_9=\{a_1,a_2,a_3,\ldots,a_6\}=\{1,2,4,5,7,8\}.$$

(a) Construct a table consisting of $n$ and $S_n$ for $n=2,3,\ldots,15$, and then compute
$$\sum_{k=1}^{m}a_k \quad \text{and} \quad \prod_{k=1}^{m}a_k \pmod n$$
in each case. Draw a conjecture for $n>15$ and prove your conjecture to be true. [Hint: Use the fact that if $a$ is relatively prime to $n$, then $n-a$ is also relatively prime to $n$.]

(b) Given a positive integer $n$ and the set $S_n$, let $P_n$ be the $m\times m$ matrix
$$P_n=\begin{bmatrix} a_1 & a_2 & a_3 & \cdots & a_{m-1} & a_m \\ a_2 & a_3 & a_4 & \cdots & a_m & a_1 \\ a_3 & a_4 & a_5 & \cdots & a_1 & a_2 \\ \vdots & \vdots & \vdots & \cdots & \vdots & \vdots \\ a_{m-1} & a_m & a_1 & \cdots & a_{m-3} & a_{m-2} \\ a_m & a_1 & a_2 & \cdots & a_{m-2} & a_{m-1} \end{bmatrix}$$
so that, for example,
$$P_9=\begin{bmatrix} 1 & 2 & 4 & 5 & 7 & 8 \\ 2 & 4 & 5 & 7 & 8 & 1 \\ 4 & 5 & 7 & 8 & 1 & 2 \\ 5 & 7 & 8 & 1 & 2 & 4 \\ 7 & 8 & 1 & 2 & 4 & 5 \\ 8 & 1 & 2 & 4 & 5 & 7 \end{bmatrix}.$$
Use a computer to compute $\det(P_n)$ and $\det(P_n) \pmod n$ for $n=2,3,\ldots,15$, and then use these results to construct a conjecture.

(c) Use the results of part (a) to prove your conjecture to be true. [Hint: Add the first $m-1$ rows of $P_n$ to its last row and then use Theorem 2.2.3.] What do these results imply about the inverse of $P_n \pmod n$?

## Hint

Pair each unit $a$ with $n-a$ for the sum. For the product, note that $S_n$ is closed under inverses modulo $n$. For (c), adding the rows makes the last row constant.

## Solution

(a) The table is:

| $n$ | $S_n$ | $\sum a_k \bmod n$ | $\prod a_k \bmod n$ |
| --- | --- | --- | --- |
| 2 | 1 | 1 | 1 |
| 3 | 1, 2 | 0 | 2 |
| 4 | 1, 3 | 0 | 3 |
| 5 | 1, 2, 3, 4 | 0 | 4 |
| 6 | 1, 5 | 0 | 5 |
| 7 | 1, 2, 3, 4, 5, 6 | 0 | 6 |
| 8 | 1, 3, 5, 7 | 0 | 1 |
| 9 | 1, 2, 4, 5, 7, 8 | 0 | 8 |
| 10 | 1, 3, 7, 9 | 0 | 9 |
| 11 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 | 0 | 10 |
| 12 | 1, 5, 7, 11 | 0 | 1 |
| 13 | 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 | 0 | 12 |
| 14 | 1, 3, 5, 9, 11, 13 | 0 | 13 |
| 15 | 1, 2, 4, 7, 8, 11, 13, 14 | 0 | 1 |

Conjectures: for $n>2$, $\sum a_k\equiv 0 \pmod n$, and $\prod a_k\equiv -1 \pmod n$ exactly when $n=4$, $n=p^{k}$, or $n=2p^{k}$ ($p$ an odd prime), and $\prod a_k\equiv 1 \pmod n$ otherwise.

Proof of the sum: by the hint, $a\in S_n$ if and only if $n-a\in S_n$. For $n>2$ the elements pair up as $\{a, n-a\}$ with $a\neq n-a$ (since $a=n-a$ would give $a=n/2$, which is not relatively prime to $n$), so
$$\sum_{k=1}^{m}a_k=\frac{m}{2}\,n\equiv 0 \pmod n.$$

Proof of the product: the map $a\mapsto a^{-1} \bmod n$ permutes $S_n$, hence
$$\prod a_k \equiv \prod a_k^{-1}=\left(\prod a_k\right)^{-1} \pmod n,$$
so $\left(\prod a_k\right)^{2}\equiv 1$, and the product is $\pm 1$. In a finite abelian group all elements other than those of order $2$ cancel in pairs with their inverses, so the product equals the product of the elements of order $2$. The group $S_n$ under multiplication has exactly one element of order $2$ (namely $-1$) exactly when it is cyclic, which happens for $n=4$, $n=p^{k}$ and $n=2p^{k}$. Then the product is $-1$, and otherwise it is $1$.

(b) Computing determinants:

| $n$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\det(P_n)$ | 1 | -3 | -8 | 160 | -24 | -27216 | 2048 | -177147 | 5760 | -5500000000 | 13824 | 4829554409472 | -4128768 | 1085767680 |
| $\det(P_n) \bmod n$ | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Conjecture: $n$ divides $\det(P_n)$ for $n\ge 3$.

(c) Adding the first $m-1$ rows of $P_n$ to its last row leaves the determinant unchanged. Each column of $P_n$ contains every element of $S_n$ exactly once, so the new last row is $(\sum a_k,\sum a_k,\ldots,\sum a_k)$. Expanding along this row,
$$\det(P_n)=\left(\sum_{k=1}^{m}a_k\right)\cdot(\text{an integer}),$$
and by part (a) the sum is divisible by $n$ for $n>2$. Hence $n \mid \det(P_n)$.

Consequently, for $n>2$ the determinant of $P_n$ is not relatively prime to $n$, so $P_n$ has no inverse modulo $n$.

## Verification

The script `pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q42.py` builds the tables, checks the sum and product statements, and checks $n \mid \det(P_n)$ for $n\ge 3$.
