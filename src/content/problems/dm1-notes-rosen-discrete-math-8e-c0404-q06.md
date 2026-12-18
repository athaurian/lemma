---
id: dm1-notes-rosen-discrete-math-8e-c0404-q06
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 6
question_label: '5.3 #55 (∗∗)'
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
- dm1-notes-rosen-discrete-math-8e-c0404-q07
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

∗∗55. Prove that $A(m,n+1) > A(m,n)$ whenever $m$ and $n$ are nonnegative integers.

## Hint

Prove the stronger statement that for each fixed $m$ the function $A(m,\cdot)$ is strictly increasing. Use double induction. The outer induction on $m$ supplies monotonicity of $A(m,\cdot)$, and the inner induction on $n$ supplies $A(m+1,n) > A(m+1,n-1)$.

## Solution

Prove the stronger statement $S(m)$: $A(m,k) > A(m,l)$ whenever $k > l \ge 0$, by induction on $m$.

**Basis step ($m = 0$).** $A(0,k) = 2k > 2l = A(0,l)$ whenever $k > l$.

**Inductive step.** Assume $S(m)$ and prove $S(m+1)$ by induction on $n$, that is, $A(m+1,n+1) > A(m+1,n)$ for all $n \ge 0$.

- $n = 0$: $A(m+1,1) = 2 > 0 = A(m+1,0)$.
- $n = 1$: $A(m+1,2) = A(m, A(m+1,1)) = A(m,2) = 4 > 2 = A(m+1,1)$, where $A(m,2) = 4$ holds for $m = 0$ by the first clause and for $m \ge 1$ by Exercise 51.
- $n \ge 2$: using the recursive clause twice,
  $$A(m+1,n+1) = A(m, A(m+1,n)) \quad \text{and} \quad A(m+1,n) = A(m, A(m+1,n-1)).$$
  By the inner inductive hypothesis, $A(m+1,n) > A(m+1,n-1)$. By the outer inductive hypothesis $S(m)$, the function $A(m,\cdot)$ is strictly increasing, so
  $$A(m, A(m+1,n)) > A(m, A(m+1,n-1)).$$
  Hence $A(m+1,n+1) > A(m+1,n)$.

The inner induction proves $S(m+1)$ from $S(m)$, so $S(m)$ holds for every $m$ by induction. Taking $n+1$ and $n$ as the two arguments gives $A(m,n+1) > A(m,n)$.
