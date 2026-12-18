---
id: dm1-notes-rosen-discrete-math-8e-c0404-q17
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 17
question_label: '5.3 #66'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q18
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q18
- dm1-notes-rosen-discrete-math-8e-c0404-q16
---

## Problem

Exercises 65–67 deal with values of iterated functions. Suppose that $f(n)$ is a function from the set of real numbers, or positive real numbers, or some other set of real numbers, to the set of real numbers such that $f(n)$ is monotonically increasing [that is, $f(n) < f(m)$ when $n < m$) and $f(n) < n$ for all $n$ in the domain of $f$]. The function $f^{(k)}(n)$ is defined recursively by

$$f^{(k)}(n) = \begin{cases} n & \text{if } k = 0 \\ f(f^{(k-1)}(n)) & \text{if } k > 0. \end{cases}$$

Furthermore, let $c$ be a positive real number. The iterated function $f_c^*$ is the number of iterations of $f$ required to reduce its argument to $c$ or less, so $f_c^*(n)$ is the smallest nonnegative integer $k$ such that $f^k(n) \le c$.

66. Let $f(n) = n/2$. Find a formula for $f^{(k)}(n)$. What is the value of $f_1^*(n)$ when $n$ is a positive integer?

## Hint

Each iteration halves the argument. To get from $n$ to $1$ or less, count the halvings.

## Solution

By induction on $k$, $f^{(k)}(n) = n/2^k$. For $k = 0$ this is $n$, and if $f^{(k)}(n) = n/2^k$, then $f^{(k+1)}(n) = (n/2^k)/2 = n/2^{k+1}$.

$f_1^*(n)$ is the smallest $k \ge 0$ with $n/2^k \le 1$, that is, $2^k \ge n$, so $k \ge \log_2 n$. Hence

$$f_1^*(n) = \boxed{\lceil \log_2 n \rceil}.$$
