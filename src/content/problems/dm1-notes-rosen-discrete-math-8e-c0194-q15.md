---
id: dm1-notes-rosen-discrete-math-8e-c0194-q15
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 15
question_label: '2.4 #15'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q15.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q12
---

## Problem

Show that the sequence $\{a_n\}$ is a solution of the recurrence relation $a_n = a_{n-1} + 2a_{n-2} + 2n - 9$ if

a) $a_n = -n + 2$.

b) $a_n = 5(-1)^n - n + 2$.

c) $a_n = 3(-1)^n + 2^n - n + 2$.

d) $a_n = 7 \cdot 2^n - n + 2$.

## Hint

The recurrence is linear with constant coefficients. The sequences $(-1)^n$ and $2^n$ satisfy the homogeneous part $a_n = a_{n-1} + 2a_{n-2}$, and $-n+2$ is a particular solution. Substitute directly to confirm each claim.

## Solution

a) $a_{n-1} + 2a_{n-2} + 2n - 9 = (-(n-1)+2) + 2(-(n-2)+2) + 2n - 9 = (-n+3) + (-2n+8) + 2n - 9 = -n + 2 = a_n$.

b) Since $(-1)^{n-1} = -(-1)^n$ and $(-1)^{n-2} = (-1)^n$,
$$
a_{n-1} + 2a_{n-2} + 2n - 9 = \left(-5(-1)^n - n + 3\right) + \left(10(-1)^n - 2n + 8\right) + 2n - 9 = 5(-1)^n - n + 2 = a_n.
$$

c) Both $(-1)^n$ and $2^n$ satisfy the homogeneous recurrence $a_n = a_{n-1} + 2a_{n-2}$, and $-n+2$ is a particular solution by (a). Hence $3(-1)^n + 2^n - n + 2 = 3(-1)^n + 2^n + (-n+2)$ is a solution, since the recurrence is linear.

d) Likewise $7 \cdot 2^n - n + 2 = 7 \cdot 2^n + (-n+2)$ is a solution, because $2^n$ satisfies the homogeneous part and $-n+2$ is a particular solution.
