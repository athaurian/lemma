---
id: dm1-notes-rosen-discrete-math-8e-c0404-q02
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 2
question_label: '5.3 #51'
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
- dm1-notes-rosen-discrete-math-8e-c0404-q03
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

51. Show that $A(m,2) = 4$ whenever $m \ge 1$.

## Hint

Induct on $m$. In the inductive step, expand $A(m+1,2)$ with the recursive clause and use $A(m+1,1) = 2$.

## Solution

Let $P(m)$ be the statement $A(m,2) = 4$, for $m \ge 1$.

**Basis step.** $m = 1$: since $A(1,1) = 2$,

$$A(1,2) = A(0, A(1,1)) = A(0,2) = 2 \cdot 2 = 4.$$

**Inductive step.** Assume $A(m,2) = 4$ for some $m \ge 1$. Then $A(m+1,1) = 2$ by the third clause, and

$$A(m+1,2) = A(m, A(m+1,1)) = A(m,2) = 4$$

by the inductive hypothesis.

By mathematical induction, $A(m,2) = 4$ for every $m \ge 1$.
