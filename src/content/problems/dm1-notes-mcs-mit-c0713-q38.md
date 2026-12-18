---
id: "dm1-notes-mcs-mit-c0713-q38"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 62
question_label: "Problem 15.62"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q38.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 732-733 / book pp. 724-725)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: corollary
    label: Corollary 9.10.11
    source: md_01/refs/mcs_mit.pdf
    page: 386
    excerpt: "Corollary 9.10.11. For any number n, if p1 , p2 , . . . , pj are the (distinct) prime factors of n, then \x12 \x13\x12 \x13 \x12 \x13 1 1 1"

---

## Problem

Problem 15.62.

Inclusion-Exclusion provides an alternative derivation of the formula for Euler's function given in Corollary 9.10.11:

$$
\phi(n) = n\prod_{i=1}^{m}\left(1 - \frac{1}{p_i}\right), \tag{15.22}
$$

where $p_1, p_2, \ldots, p_m$ are the distinct prime factors of $n$.

The proof hinges on an algebraic formula about a product of simple sums:

$$
\prod_{i=1}^{n}(1+x_i) = \sum_{I \subseteq \{1,\ldots,n\}} \prod_{j \in I} x_j. \tag{15.23}
$$

(a) Verify (15.23) in the case $n = 3$.

(b) Now briefly explain why (15.23) is true.

To prove (15.22), let $S$ be the set of integers in $[0..n)$ that are not relatively prime to $n$, so $\phi(n) = n - |S|$.

(c) Let $C_a$ be the set of integers in $[0..n)$ that are divisible by $a$:

$$
C_a := \{k \in [0..n) \mid a \text{ is a factor of } k\}.
$$

Explain why

$$
S = \bigcup_{i=1}^{m} C_{p_i}. \tag{15.24}
$$

We'll be able to find the size of the union (15.24) using Inclusion-Exclusion because the intersections of the $C_{p_i}$'s are easy to count.

(d) Suppose $p, q, r$ are distinct prime divisors of $n$. Prove that

$$
|C_p \cap C_q \cap C_r| = \frac{n}{pqr}.
$$

Of course the solution to part (d) extends to arbitrary intersections of $C_p$'s. Accordingly, we now assume

$$
\left|\bigcap_{j \in I} C_{p_j}\right| = \frac{n}{\prod_{j \in I} p_j}, \tag{15.25}
$$

for any nonempty set $I \subseteq [1..m]$. In fact, equation (15.25) even holds for $I = \emptyset$ since, by convention, an empty intersection of subsets of $[0..n)$ equals $[0..n)$, and an empty product equals 1.

(e) Justify each of the steps in the following derivation of a formula for the size of $S$.

$$
\begin{aligned}
|S| &= \left|\bigcup_{i=1}^{m} C_{p_i}\right| \\
&= \sum_{\emptyset \neq I \subseteq [1..m]} (-1)^{|I|+1}\left|\bigcap_{i \in I} C_{p_i}\right| \\
&= \left[\sum_{I \subseteq [1..m]} (-1)^{|I|+1}\left|\bigcap_{i \in I} C_{p_i}\right|\right] + n \\
&= n - \sum_{I \subseteq [1..m]} (-1)^{|I|}\left|\bigcap_{i \in I} C_{p_i}\right| \\
&= n - \sum_{I \subseteq [1..m]} (-1)^{|I|}\frac{n}{\prod_{j \in I} p_j} \\
&= n - n\sum_{I \subseteq [1..m]} \prod_{j \in I} \frac{1}{(-p_j)} \\
&= n - n\prod_{i=1}^{m}\left(1 - \frac{1}{p_i}\right)
\end{aligned}
$$

(f) Use part (e) to complete the proof of (15.22).

## Hint

For (a) expand both sides for $n=3$. For (b) argue that expanding the product means choosing one factor from each bracket. For (c) a number in $[0..n)$ fails to be relatively prime to $n$ exactly when some prime factor of $n$ divides it. For (d) count multiples of $pqr$ in $[0..n)$. In (e) match each line with (15.24), (I-E) style, (15.25) and (15.23).

## Solution

(a) For $n=3$,

$$
\prod_{i=1}^3 (1+x_i) = 1 + x_1 + x_2 + x_3 + x_1x_2 + x_1x_3 + x_2x_3 + x_1x_2x_3,
$$

which is exactly $\sum_{I \subseteq \{1,2,3\}}\prod_{j\in I}x_j$, one term per subset.

(b) Expanding the product means choosing, from each bracket $(1+x_i)$, either the $1$ or the $x_i$. The terms are indexed by the set $I$ of brackets where $x_i$ was chosen, and the term is $\prod_{j\in I}x_j$. Every subset $I$ occurs exactly once.

(c) An integer $k \in [0..n)$ is not relatively prime to $n$ exactly when some prime $p_i$ divides both $k$ and $n$, that is, when $k \in C_{p_i}$ for some $i$. So $S = \bigcup_i C_{p_i}$.

(d) The elements of $[0..n)$ divisible by all of $p,q,r$ are the multiples of $pqr$, and since $pqr \mid n$ there are exactly $n/(pqr)$ of them.

(e) The steps are justified as follows.

1. $|S| = |\bigcup_i C_{p_i}|$ is (15.24).
2. Inclusion-Exclusion applied to the union.
3. Adding and subtracting the $I = \emptyset$ term $(-1)^{0+1}|C|$, where the empty intersection is $[0..n)$ of size $n$ by convention.
4. Rewrite $(-1)^{|I|+1} = -(-1)^{|I|}$ and pull the $+n$ to the front.
5. Equation (15.25) for every $I$, including $I=\emptyset$.
6. Factor $(-1)^{|I|}/\prod_{j\in I}p_j = \prod_{j\in I}(-1/p_j) = \prod_{j\in I} 1/(-p_j)$.
7. Equation (15.23) with $x_j = -1/p_j$.

(f) By (e), $|S| = n - n\prod_{i=1}^m(1-1/p_i)$, so

$$
\phi(n) = n - |S| = n\prod_{i=1}^{m}\left(1 - \frac{1}{p_i}\right).
$$
