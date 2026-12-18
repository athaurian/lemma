---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q063"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 63
question_label: "63**"
points: null
language: "en"
topics:
  - "mathematical-induction"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 353)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $a_1, a_2, \ldots, a_n$ be positive real numbers. The arithmetic mean of these numbers is defined by
$$A = (a_1 + a_2 + \cdots + a_n)/n,$$
and the geometric mean of these numbers is defined by
$$G = (a_1 a_2 \cdots a_n)^{1/n}.$$
Use mathematical induction to prove that $A \ge G$.

## Hint

First prove the inequality when $n$ is a power of 2 by induction, using the $n = 2$ case $(a+b)/2 \ge \sqrt{ab}$. Then derive the case $n$ from the case $n+1$ by applying it to $a_1, \ldots, a_n$ and to their arithmetic mean.

## Solution

Write $A_n = \frac{a_1 + \cdots + a_n}{n}$ and $G_n = (a_1 \cdots a_n)^{1/n}$. Prove $A_n \ge G_n$.

**Step 1: $n = 2^r$ by induction on $r$.** For $r = 1$, $A_2 \ge G_2$ is $(\frac{a+b}{2})^2 - ab = \frac{(a-b)^2}{4} \ge 0$. Assume the claim for $2^r$ and let $n = 2^{r+1}$ with numbers $a_1, \ldots, a_{2n}$ split into two blocks of $n$. By the $n = 2$ case,
$$A_{2n} = \frac{A(a_1,\ldots,a_n) + A(a_{n+1},\ldots,a_{2n})}{2} \ge \sqrt{A(a_1,\ldots,a_n) \cdot A(a_{n+1},\ldots,a_{2n})},$$
and by the inductive hypothesis each block's arithmetic mean is at least its geometric mean, so
$$A_{2n} \ge \sqrt{G(a_1,\ldots,a_n) \cdot G(a_{n+1},\ldots,a_{2n})} = (a_1 \cdots a_{2n})^{1/(2n)} = G_{2n}.$$

**Step 2: downward from $n+1$ to $n$.** Suppose $A_{n+1} \ge G_{n+1}$ holds for all positive numbers. Given $a_1, \ldots, a_n$, set $a_{n+1} = A_n$. Then $A_{n+1} = A_n$, so
$$A_n = A_{n+1} \ge G_{n+1} = (a_1 \cdots a_n A_n)^{1/(n+1)}.$$
Raising to the power $n+1$ and dividing by $A_n$ (positive) gives $A_n^n \ge a_1 \cdots a_n$, that is, $A_n \ge G_n$.

**Conclusion.** Every $n$ is at most some power of 2, and Step 1 with Step 2 gives $A_n \ge G_n$ for all $n$.
