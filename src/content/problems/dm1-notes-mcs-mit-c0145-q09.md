---
id: "dm1-notes-mcs-mit-c0145-q09"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 5 Problems (Induction and Strong Induction)"
paper_slug: "mcs-ch5"
question_number: 9
question_label: "5.9"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "propositional-logic"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-mcs-mit-c0145-q09.py"
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 165-166)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: Problem 3.6
    source: md_01/refs/mcs_mit.pdf
    page: 79
    excerpt: Problem 3.6. Propositional logic comes up in digital circuit design using the convention that T corresponds to 1 and F to 0. A simple example is a 2-bit half-adder circuit. This circuit has 3 binary inputs, a1 ; a0 and b, and 3 binary outputs, c; s1 ; s0 . The 2-bit word a1 a0 gives the binary representation of an integer k between 0 and 3. The 3-bit word cs1 s0 gives the binary representation of k C b. The third output bit c is called the final carry bit. So if k and b were both 1, then the value of a1 a0 would be 01 and the value of the output cs1 s0 would 010, namely, the 3-bit binary representation of 1 C 1.

---

## Problem

**Problem 5.9.** For any binary string $\alpha$ let $\operatorname{num}(\alpha)$ be the nonnegative integer it represents in binary notation (possibly with leading zeroes). For example, $\operatorname{num}(10) = 2$, and $\operatorname{num}(0101) = 5$.

An $n+1$-bit adder adds two $n+1$-bit binary numbers. More precisely, an $n+1$-bit adder takes two length $n+1$ binary strings

$$\alpha_n := a_n \ldots a_1 a_0, \qquad \beta_n := b_n \ldots b_1 b_0,$$

and a binary digit $c_0$ as inputs, and produces a length-$(n+1)$ binary string

$$\gamma_n := s_n \ldots s_1 s_0,$$

and a binary digit $c_{n+1}$ as outputs, and satisfies the specification:

$$\operatorname{num}(\alpha_n) + \operatorname{num}(\beta_n) + c_0 = 2^{n+1} c_{n+1} + \operatorname{num}(\gamma_n). \qquad (5.9)$$

There is a straighforward way to implement an $n+1$-bit adder as a digital circuit: an $n+1$-bit ripple-carry circuit has $1 + 2(n+1)$ binary inputs

$$a_n, \ldots, a_1, a_0, b_n, \ldots, b_1, b_0, c_0,$$

and $n+2$ binary outputs,

$$c_{n+1}, s_n, \ldots, s_1, s_0.$$

As in Problem 3.6, the ripple-carry circuit is specified by the following formulas:

$$s_i := a_i \text{ XOR } b_i \text{ XOR } c_i \qquad (5.10)$$

$$c_{i+1} := (a_i \text{ AND } b_i) \text{ OR } (a_i \text{ AND } c_i) \text{ OR } (b_i \text{ AND } c_i) \qquad (5.11)$$

for $0 \le i \le n$, where we follow the convention that $1$ corresponds to $\mathrm{T}$ and $0$ corresponds to $\mathrm{F}$.

(a) Verify that definitions (5.10) and (5.11) imply that

$$a_n + b_n + c_n = 2c_{n+1} + s_n. \qquad (5.12)$$

for all $n \in \mathbb{N}$.

(b) Prove by induction on $n$ that an $n+1$-bit ripple-carry circuit really is an $n+1$-bit adder, that is, its outputs satisfy (5.9).

Hint: You may assume that, by definition of binary representation of integers,

$$\operatorname{num}(\alpha_{n+1}) = a_{n+1} 2^{n+1} + \operatorname{num}(\alpha_n). \qquad (5.13)$$

## Hint

For (a) there are only eight cases for the bits $(a_n, b_n, c_n)$. For (b) add the new most significant column to the induction hypothesis and use (5.12).

## Solution

(a) Let $m$ be the majority of the three bits, $m = (a \text{ AND } b) \text{ OR } (a \text{ AND } c) \text{ OR } (b \text{ AND } c)$, and $s = a \text{ XOR } b \text{ XOR } c$. For bits, $s$ is $1$ exactly when an odd number of $a, b, c$ are $1$, and $m$ is $1$ exactly when at least two are $1$. Checking the four possible numbers of ones:

| ones among $a,b,c$ | $s$ | $m$ | $a+b+c$ | $2m+s$ |
| --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 0 |
| 1 | 1 | 0 | 1 | 1 |
| 2 | 0 | 1 | 2 | 2 |
| 3 | 1 | 1 | 3 | 3 |

In every case $a + b + c = 2m + s$, which is (5.12) with $c_{n+1} = m$ and $s_n = s$.

(b) Proof by induction on $n$. The induction hypothesis $P(n)$ is that the $n+1$-bit ripple-carry circuit satisfies (5.9) for every choice of inputs $a_n, \ldots, a_0, b_n, \ldots, b_0, c_0$.

**Base case** ($n = 0$). By (5.12), $a_0 + b_0 + c_0 = 2c_1 + s_0$. Since $\operatorname{num}(\alpha_0) = a_0$, $\operatorname{num}(\beta_0) = b_0$ and $\operatorname{num}(\gamma_0) = s_0$, this is exactly (5.9).

**Inductive step.** Assume $P(n)$, that is,

$$\operatorname{num}(\alpha_n) + \operatorname{num}(\beta_n) + c_0 = 2^{n+1} c_{n+1} + \operatorname{num}(\gamma_n).$$

Using (5.13) for $\alpha$, $\beta$ and the analogous identity $\operatorname{num}(\gamma_{n+1}) = s_{n+1} 2^{n+1} + \operatorname{num}(\gamma_n)$,

$$\operatorname{num}(\alpha_{n+1}) + \operatorname{num}(\beta_{n+1}) + c_0 = 2^{n+1}(a_{n+1} + b_{n+1}) + \bigl[\operatorname{num}(\alpha_n) + \operatorname{num}(\beta_n) + c_0\bigr]$$

$$= 2^{n+1}(a_{n+1} + b_{n+1}) + 2^{n+1} c_{n+1} + \operatorname{num}(\gamma_n) \qquad \text{(by } P(n)\text{)}$$

$$= 2^{n+1}(a_{n+1} + b_{n+1} + c_{n+1}) + \operatorname{num}(\gamma_n)$$

$$= 2^{n+1}(2c_{n+2} + s_{n+1}) + \operatorname{num}(\gamma_n) \qquad \text{(by (5.12))}$$

$$= 2^{n+2} c_{n+2} + s_{n+1} 2^{n+1} + \operatorname{num}(\gamma_n) = 2^{n+2} c_{n+2} + \operatorname{num}(\gamma_{n+1}).$$

This is (5.9) for $n+1$, so $P(n+1)$ holds. By induction $P(n)$ holds for all $n$. $\square$
