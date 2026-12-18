---
id: dm1-notes-rosen-discrete-math-8e-c0404-q07
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 7
question_label: '5.3 #56 (∗)'
points: null
language: en
topics:
- strong-induction
- mathematical-induction
difficulty: 3
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q08
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q08
- dm1-notes-rosen-discrete-math-8e-c0404-q06
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

∗56. Prove that $A(m+1,n) \ge A(m,n)$ whenever $m$ and $n$ are nonnegative integers.

## Hint

Induct on $m$, and inside the inductive step induct on $n$. Use the monotonicity of $A(m,\cdot)$ from Exercise 55 to compare $A(m, x)$ with $A(m, y)$ when $x \ge y$.

## Solution

We prove, by induction on $m$, the statement $T(m)$: $A(m+1,n) \ge A(m,n)$ for every $n \ge 0$.

**Basis step ($m = 0$).** $A(0,n) = 2n$ and $A(1,n) = 2^n$ for $n \ge 1$, with $A(1,0) = 0 = A(0,0)$. For $n \ge 1$, $2^n \ge 2n$ (induction on $n$: equality at $n = 1$, and $2^{n+1} = 2 \cdot 2^n \ge 2 \cdot 2n \ge 2(n+1)$). So $A(1,n) \ge A(0,n)$ for all $n$.

**Inductive step.** Assume $T(m)$: $A(m+1,x) \ge A(m,x)$ for every $x \ge 0$. Show $A(m+2,n) \ge A(m+1,n)$ by induction on $n$.

- $n = 0$: $A(m+2,0) = 0 = A(m+1,0)$.
- $n = 1$: $A(m+2,1) = 2 = A(m+1,1)$.
- $n \ge 2$: by the recursive clause,
  $$A(m+2,n) = A(m+1, A(m+2,n-1)) \quad \text{and} \quad A(m+1,n) = A(m, A(m+1,n-1)).$$
  The inner inductive hypothesis gives $A(m+2,n-1) \ge A(m+1,n-1)$, and $A(m+1,\cdot)$ is strictly increasing by Exercise 55, so
  $$A(m+1, A(m+2,n-1)) \ge A(m+1, A(m+1,n-1)).$$
  The outer hypothesis $T(m)$ applied to $x = A(m+1,n-1)$ gives
  $$A(m+1, A(m+1,n-1)) \ge A(m, A(m+1,n-1)).$$
  Chaining the two inequalities yields $A(m+2,n) \ge A(m+1,n)$.

By induction on $m$, $A(m+1,n) \ge A(m,n)$ for all $m, n \ge 0$.
