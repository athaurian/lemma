---
id: dm1-notes-rosen-discrete-math-8e-c0404-q18
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 18
question_label: '5.3 #67'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q17
- dm1-notes-rosen-discrete-math-8e-c0404-q16
---

## Problem

Exercises 65–67 deal with values of iterated functions. Suppose that $f(n)$ is a function from the set of real numbers, or positive real numbers, or some other set of real numbers, to the set of real numbers such that $f(n)$ is monotonically increasing [that is, $f(n) < f(m)$ when $n < m$) and $f(n) < n$ for all $n$ in the domain of $f$]. The function $f^{(k)}(n)$ is defined recursively by

$$f^{(k)}(n) = \begin{cases} n & \text{if } k = 0 \\ f(f^{(k-1)}(n)) & \text{if } k > 0. \end{cases}$$

Furthermore, let $c$ be a positive real number. The iterated function $f_c^*$ is the number of iterations of $f$ required to reduce its argument to $c$ or less, so $f_c^*(n)$ is the smallest nonnegative integer $k$ such that $f^k(n) \le c$.

67. Let $f(n) = \sqrt{n}$. Find a formula for $f^{(k)}(n)$. What is the value of $f_2^*(n)$ when $n$ is a positive integer?

## Hint

Each iteration takes a square root, which halves the exponent when $n$ is written as a power. Solve $n^{1/2^k} \le 2$ by taking $\log_2$ twice.

## Solution

By induction on $k$, $f^{(k)}(n) = \boxed{n^{1/2^k}}$. For $k = 0$ this is $n$, and if $f^{(k)}(n) = n^{1/2^k}$, then $f^{(k+1)}(n) = \sqrt{n^{1/2^k}} = n^{1/2^{k+1}}$.

$f_2^*(n)$ is the smallest $k \ge 0$ with $n^{1/2^k} \le 2$. For $n = 1$ this holds with $k = 0$, so $f_2^*(1) = 0$. For $n \ge 2$, raising both sides to the power $2^k$ (all quantities are positive) gives the equivalent condition $n \le 2^{2^k}$, that is, $\log_2 n \le 2^k$, which means $k \ge \log_2 \log_2 n$. Hence for $n \ge 2$

$$f_2^*(n) = \boxed{\lceil \log_2 \log_2 n \rceil},$$

with $f_2^*(1) = 0$.
