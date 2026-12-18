---
id: dm1-notes-rosen-discrete-math-8e-c0404-q03
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 3
question_label: '5.3 #52'
points: null
language: en
topics:
- strong-induction
- mathematical-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q05
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q05
- dm1-notes-rosen-discrete-math-8e-c0404-q02
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

52. Show that $A(1,n) = 2^n$ whenever $n \ge 1$.

## Hint

Induct on $n$. The recursive clause gives $A(1,n+1) = A(0, A(1,n))$, and $A(0,k) = 2k$.

## Solution

Let $P(n)$ be the statement $A(1,n) = 2^n$, for $n \ge 1$.

**Basis step.** $n = 1$: $A(1,1) = 2 = 2^1$.

**Inductive step.** Assume $A(1,n) = 2^n$ for some $n \ge 1$. Since $n + 1 \ge 2$,

$$A(1,n+1) = A(0, A(1,n)) = 2 \cdot A(1,n) = 2 \cdot 2^n = 2^{n+1}.$$

By mathematical induction, $A(1,n) = 2^n$ for every $n \ge 1$.
