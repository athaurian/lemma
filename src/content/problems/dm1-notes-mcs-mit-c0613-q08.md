---
id: "dm1-notes-mcs-mit-c0613-q08"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 8
question_label: "14.8"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (p. 647)"
has_diagram: false
---

## Problem

Let $f: \mathbb{R} \to \mathbb{R}$ be a continuous, weakly increasing function. Say that $f$ grows slowly when

$$f(n) = o\left(\int_1^n f(x)\,dx\right).$$

(a) Prove that the function $f_a(n) \coloneqq n^a$ grows slowly for any $a > 0$.

(b) Prove that the function $e^n$ does not grow slowly.

(c) Prove that if $f$ grows slowly, then

$$\int_1^n f(x)\,dx \sim \sum_{i=1}^{n} f(i).$$

## Hint

For (a) and (b) compute the integral explicitly and compare its growth with $f(n)$. For (c) use the integral bound $I+f(1) \le S \le I+f(n)$ for weakly increasing $f$, where $f(n)=o(I)$ is exactly the slow-growth hypothesis.

## Solution

Let $I(n)=\int_1^n f(x)\,dx$.

(a) $I(n)=\int_1^n x^a dx=\dfrac{n^{a+1}-1}{a+1}$, which grows like $n^{a+1}/(a+1)$. Then

$$\frac{f_a(n)}{I(n)}=\frac{(a+1)n^a}{n^{a+1}-1}\to 0 \quad (n\to\infty),$$

so $f_a(n)=o(I(n))$ and $f_a$ grows slowly.

(b) $I(n)=\int_1^n e^x dx=e^n-e$. Then $\dfrac{e^n}{e^n-e}\to 1 \ne 0$, so $e^n$ is not $o(I(n))$ and $e^n$ does not grow slowly.

(c) Assume $f$ is positive (otherwise the statement is vacuous or ill-formed, since $f(n)=o(0)$ is undefined). Since $f$ is weakly increasing and continuous, Theorem 14.3.2 implies

$$I(n)+f(1) \le \sum_{i=1}^{n} f(i) \le I(n)+f(n).$$

The slow-growth hypothesis says $f(n)=o(I(n))$. Also $I(n) \ge f(1)(n-1)\to\infty$, which means $f(1)=o(I(n))$ as well. Dividing the chain by $I(n)$,

$$1+\frac{f(1)}{I(n)} \le \frac{\sum_{i=1}^n f(i)}{I(n)} \le 1+\frac{f(n)}{I(n)},$$

and both outer terms converge to $1$. By the squeeze theorem $\sum_{i=1}^n f(i)/I(n)\to 1$, that is, $\int_1^n f(x)\,dx \sim \sum_{i=1}^n f(i)$.
