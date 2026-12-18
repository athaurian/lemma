---
id: dm1-notes-rosen-discrete-math-8e-c0404-q16
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 16
question_label: '5.3 #65'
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
- dm1-notes-rosen-discrete-math-8e-c0404-q17
---

## Problem

Exercises 65–67 deal with values of iterated functions. Suppose that $f(n)$ is a function from the set of real numbers, or positive real numbers, or some other set of real numbers, to the set of real numbers such that $f(n)$ is monotonically increasing [that is, $f(n) < f(m)$ when $n < m$) and $f(n) < n$ for all $n$ in the domain of $f$]. The function $f^{(k)}(n)$ is defined recursively by

$$f^{(k)}(n) = \begin{cases} n & \text{if } k = 0 \\ f(f^{(k-1)}(n)) & \text{if } k > 0. \end{cases}$$

Furthermore, let $c$ be a positive real number. The iterated function $f_c^*$ is the number of iterations of $f$ required to reduce its argument to $c$ or less, so $f_c^*(n)$ is the smallest nonnegative integer $k$ such that $f^k(n) \le c$.

65. Let $f(n) = n - a$, where $a$ is a positive integer. Find a formula for $f^{(k)}(n)$. What is the value of $f_0^*(n)$ when $n$ is a positive integer?

## Hint

Compute the first few iterates and guess the pattern. For example, $f^{(2)}(n) = f(n-a) = n-2a$. Then count how many subtractions of $a$ are needed to reach $0$ or below.

## Solution

By induction on $k$, $f^{(k)}(n) = n - ka$. For $k = 0$ this is $n$, and if $f^{(k)}(n) = n - ka$, then $f^{(k+1)}(n) = f(n - ka) = (n - ka) - a = n - (k+1)a$.

$f_0^*(n)$ is the smallest $k \ge 0$ with $n - ka \le 0$, that is, $ka \ge n$, so $k \ge n/a$. Hence

$$f_0^*(n) = \boxed{\left\lceil \frac{n}{a} \right\rceil}.$$
