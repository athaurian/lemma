---
id: dm1-notes-rosen-discrete-math-8e-c0404-q01
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 1
question_label: '5.3 #50'
points: null
language: en
topics:
- strong-induction
difficulty: 1
question_format: short-answer
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q01.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
audit_notes:
- The unit starts mid-exercise-set on p. 404. The definition of Ackermann's function used by Exercises 50-57 is printed on p. 380, just before this unit, and is reproduced in the Problem section.
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q04
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q04
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

50. Find these values of Ackermann's function.

a) $A(1,0)$  b) $A(0,1)$  c) $A(1,1)$  d) $A(2,2)$

## Hint

Match each pair of arguments to the first clause whose condition holds, and only use the recursive clause when $m \ge 1$ and $n \ge 2$.

## Solution

a) $A(1,0)$: here $m \ge 1$ and $n = 0$, so the second clause gives $A(1,0) = \boxed{0}$.

b) $A(0,1)$: here $m = 0$, so the first clause gives $A(0,1) = 2 \cdot 1 = \boxed{2}$.

c) $A(1,1)$: here $m \ge 1$ and $n = 1$, so the third clause gives $A(1,1) = \boxed{2}$.

d) $A(2,2)$: here $m \ge 1$ and $n \ge 2$, so

$$A(2,2) = A(1, A(2,1)) = A(1, 2) = A(0, A(1,1)) = A(0,2) = 2 \cdot 2 = \boxed{4}.$$
