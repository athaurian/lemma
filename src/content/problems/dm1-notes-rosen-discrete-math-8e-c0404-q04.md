---
id: dm1-notes-rosen-discrete-math-8e-c0404-q04
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 4
question_label: '5.3 #53'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q04.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q01
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

53. Find these values of Ackermann's function.

a) $A(2,3)$  *b) $A(3,3)$

## Hint

Reduce each value with the recursive clause until the first three clauses apply. The identities $A(m,2) = 4$ and $A(1,n) = 2^n$ from Exercises 51 and 52 are useful.

## Solution

a) $A(2,3) = A(1, A(2,2))$. Since $A(2,2) = 4$ (Exercise 50d), $A(2,3) = A(1,4) = 2^4 = \boxed{16}$.

b) First $A(3,1) = 2$, so $A(3,2) = A(2, A(3,1)) = A(2,2) = 4$. Then

$$A(3,3) = A(2, A(3,2)) = A(2,4) = A(1, A(2,3)) = A(1,16) = 2^{16} = \boxed{65536}.$$
