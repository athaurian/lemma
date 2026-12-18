---
id: dm1-notes-rosen-discrete-math-8e-c0404-q08
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 8
question_label: '5.3 #57'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q07
- dm1-notes-rosen-discrete-math-8e-c0404-q06
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

57. Prove that $A(i,j) \ge j$ whenever $i$ and $j$ are nonnegative integers.

## Hint

Apply Exercise 56 repeatedly to lower the first argument to 0, then use $A(0,j) = 2j \ge j$.

## Solution

By Exercise 56, $A(k+1,j) \ge A(k,j)$ for every $k \ge 0$. Chaining these inequalities from $k = i-1$ down to $k = 0$ gives

$$A(i,j) \ge A(i-1,j) \ge \dots \ge A(0,j) = 2j \ge j,$$

where $2j \ge j$ because $j \ge 0$. Hence $A(i,j) \ge j$ for all nonnegative integers $i$ and $j$.
