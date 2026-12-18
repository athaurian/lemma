---
id: "dm1-notes-mcs-mit-c0713-q37"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 61
question_label: "Problem 15.61"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0713-q37.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 731-732 / book pp. 723-724)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Problem 15.61.

How many of the numbers up to $n$ are prime? The Inclusion-Exclusion Principle offers a useful way to calculate the answer when $n$ is large. Actually, we will use Inclusion-Exclusion to count the number of composite (nonprime) positive integers up to $n$. Subtracting this from $n$ then gives the number of primes.

Let $C_n$ be the set of composite numbers in $(1..n]$, and let $A_m$ be the set of numbers in the interval $(m..n]$ that are divisible by $m$. Note that $A_m := \emptyset$ for $m \ge n$, by definition. So

$$
C_n = \bigcup_{i=2}^{n-1} A_i. \tag{15.20}
$$

(a) Verify that if $m \mid k$, then $A_m \supseteq A_k$.

(b) Explain why the right-hand side of (15.20) equals

$$
\bigcup_{\substack{p \le \sqrt{n} \\ p \text{ prime}}} A_p. \tag{15.21}
$$

(c) Explain why $|A_m| = \lfloor n/m \rfloor - 1$ for $m \ge 2$.

(d) Consider any two relatively prime numbers $a, b \le n$. What is the one number in $(A_a \cap A_b) - A_{ab}$?

(e) Let $P$ be a finite set of at least two primes. Give a simple formula for

$$
\left| \bigcap_{p \in P} A_p \right|.
$$

(f) Use the Inclusion-Exclusion principle to obtain a formula for $|C_{150}|$ in terms the sizes of intersections among the sets $A_2, A_3, A_5, A_7, A_{11}$. (Omit the intersections that are empty; for example, any intersection of more than three of these sets must be empty.)

(g) Use this formula to find the number of primes up to 150.

## Hint

For (d), a multiple of both $a$ and $b$ is a multiple of $ab$, and $A_{ab}$ misses exactly $ab$ itself. For (e), a number divisible by every prime in $P$ and larger than all of them is just a multiple of $\prod_{p\in P}p$. For (f), use $\sum_p|A_p| - \sum_{p<q}|A_p\cap A_q| + \sum_{p<q<r}|A_p\cap A_q\cap A_r|$.

## Solution

(a) If $x \in A_k$ then $x > k \ge m$ and $k \mid x$, hence $m \mid x$, so $x \in A_m$.

(b) Every composite $c \le n$ has a prime factor $p \le \sqrt{c} \le \sqrt{n}$, so $c \in A_p$ for some prime $p \le \sqrt{n}$. Conversely each $A_p$ is one of the $A_i$, so the two unions are equal (and the indices $i \ge \sqrt{n}$ add only sets contained in some $A_p$).

(c) The multiples of $m$ in $(m..n]$ are $2m, 3m, \ldots, \lfloor n/m\rfloor m$, so there are $\boxed{\lfloor n/m\rfloor - 1}$ of them.

(d) $A_a \cap A_b$ consists of the multiples of $ab$ that exceed both $a$ and $b$, and $A_{ab}$ consists of the multiples of $ab$ that exceed $ab$. Their difference is the single number $\boxed{ab}$.

(e) For $|P| \ge 2$ with $M = \prod_{p\in P}p$, a number in every $A_p$ is a multiple of $M$ larger than every $p \in P$. Since $M \ge 2\max P > \max P$, every multiple of $M$ up to $n$ qualifies, so

$$
\left|\bigcap_{p\in P}A_p\right| = \boxed{\left\lfloor \frac{n}{M} \right\rfloor}.
$$

(For a single prime, $|A_p| = \lfloor n/p\rfloor - 1$.)

(f) With $n = 150$ and primes $2,3,5,7,11$ (all the primes $\le \sqrt{150}$),

$$
|C_{150}| = \sum_p |A_p| - \sum_{p<q}|A_p\cap A_q| + \sum_{p<q<r}|A_p\cap A_q\cap A_r|,
$$

since any intersection of four or more is empty ($2\cdot 3\cdot 5\cdot 7 = 210 > 150$). Concretely, the singles sum to $74+49+29+20+12 = 184$, the ten pairs to $\lfloor 150/pq\rfloor$ with total $84$, and the six nonempty triples (products $30,42,66,70,105,110$) total $14$. Hence

$$
|C_{150}| = 184 - 84 + 14 = \boxed{114}.
$$

(g) Subtracting the composites (and also the number 1, which is neither prime nor composite) from 150 gives

$$
\pi(150) = 150 - 114 - 1 = \boxed{35}.
$$
