---
id: dm1-notes-rosen-discrete-math-8e-c0404-q05
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 5
question_label: '5.3 #54 (∗)'
points: null
language: en
topics:
- strong-induction
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0404-q05.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q03
- dm1-notes-rosen-discrete-math-8e-c0404-q02
---

## Problem

Exercises 50–57 involve this version of Ackermann's function:

$$A(m,n) = \begin{cases} 2n & \text{if } m = 0 \\ 0 & \text{if } m \ge 1 \text{ and } n = 0 \\ 2 & \text{if } m \ge 1 \text{ and } n = 1 \\ A(m-1, A(m, n-1)) & \text{if } m \ge 1 \text{ and } n \ge 2 \end{cases}$$

∗54. Find $A(3,4)$.

## Hint

Use $A(3,3) = 65536$ from Exercise 53, then work out $A(2,n)$: from $A(2,n+1) = A(1, A(2,n)) = 2^{A(2,n)}$ you get a tower of powers of 2.

## Solution

From Exercise 53, $A(3,3) = 65536$, so

$$A(3,4) = A(2, A(3,3)) = A(2, 65536).$$

Now $A(2,1) = 2$ and, for $n \ge 1$,

$$A(2,n+1) = A(1, A(2,n)) = 2^{A(2,n)}.$$

So $A(2,n)$ is the power tower of $n$ twos:

$$A(2,1) = 2, \quad A(2,2) = 2^2 = 4, \quad A(2,3) = 2^4 = 16, \quad A(2,4) = 2^{16} = 65536, \ \dots$$

Therefore

$$A(3,4) = A(2,65536) = \underbrace{2^{2^{\cdot^{\cdot^{2}}}}}_{65536 \text{ twos}} = \boxed{2 \uparrow\uparrow 65536},$$

using Knuth's up-arrow notation. This number is far too large to write in decimal. Since the tower has $65536$ levels, its decimal representation has vastly more than $65536$ digits.
