---
id: "dm1-notes-mcs-mit-c0713-q06"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 15 Cardinality Rules Problem Set"
paper_slug: "mcs-mit-ch15"
question_number: 30
question_label: "Problem 15.30"
points: null
language: "en"
topics:
  - "counting-rules"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "md_01/refs/mcs_mit.pdf (PDF pp. 715-716 / book pp. 707-708)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: theorem
    label: Theorem 9.10.8
    source: md_01/refs/mcs_mit.pdf

---

## Problem

Problem 15.30.

Let $p$ be a prime number.

(a) Explain why the multinomial coefficient

$$
\binom{p}{k_1, k_2, \ldots, k_n}
$$

is divisible by $p$ if all the $k_i$'s are nonnegative integers less than $p$.

(b) Conclude from part (a) that

$$
(x_1 + x_2 + \cdots + x_n)^p \equiv x_1^p + x_2^p + \cdots + x_n^p \pmod{p}. \tag{15.12}
$$

(Do not prove this using Fermat's "little" Theorem. The point of this problem is to offer an independent proof of Fermat's theorem.)

(c) Explain how (15.12) immediately proves Fermat's Little Theorem 9.10.8:

$$
n^{p-1} \equiv 1 \pmod{p}
$$

when $n$ is not a multiple of $p$.

## Hint

In (a), write the multinomial as $p$ times an integer, since no factor $k_i!$ in the denominator contains the prime $p$. In (b), expand by the Multinomial Theorem and discard every term whose coefficient is a multiple of $p$. In (c), set all $x_i$ equal to $n$.

## Solution

(a) Assume $k_1 + \cdots + k_n = p$ (otherwise the coefficient is not used) and $0 \le k_i < p$. Then

$$
\binom{p}{k_1, \ldots, k_n} = \frac{p!}{k_1!\,k_2!\cdots k_n!} = p\cdot \frac{(p-1)!}{k_1!\,k_2!\cdots k_n!}.
$$

Since every $k_i < p$, none of the factorials $k_i!$ is divisible by the prime $p$, so $p$ does not divide the product $k_1!\cdots k_n!$. This product divides $(p-1)!$ (the multinomial coefficient is an integer), hence the fraction is an integer and the coefficient is $p$ times that integer.

(b) By the Multinomial Theorem,

$$
(x_1 + \cdots + x_n)^p = \sum_{k_1 + \cdots + k_n = p} \binom{p}{k_1,\ldots,k_n} x_1^{k_1}\cdots x_n^{k_n}.
$$

If all $k_i < p$, part (a) makes the coefficient a multiple of $p$, so the term vanishes modulo $p$. The only remaining tuples have some $k_i = p$ (all others zero), producing exactly $x_1^p + \cdots + x_n^p$. Hence (15.12).

(c) Put $x_1 = \cdots = x_n = n$ in (15.12). The left side is $n^p$ and the right side is $n$ copies of $n^p$, so $n^p \equiv n \pmod{p}$. If $p$ does not divide $n$, multiply both sides by the inverse of $n$ modulo $p$ to get $n^{p-1} \equiv 1 \pmod{p}$.
