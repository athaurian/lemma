---
id: dm1-notes-rosen-discrete-math-8e-c0194-q12
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0194
question_number: 12
question_label: '2.4 #12'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q12.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q15
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q15
---

## Problem

Show that the sequence $\{a_n\}$ is a solution of the recurrence relation $a_n = -3a_{n-1} + 4a_{n-2}$ if

a) $a_n = 0$.

b) $a_n = 1$.

c) $a_n = (-4)^n$.

d) $a_n = 2(-4)^n + 3$.

## Hint

Substitute each candidate into the right-hand side and simplify. For (c), factor out $(-4)^{n-2}$. For (d), use that a linear combination of solutions is again a solution.

## Solution

a) $-3 \cdot 0 + 4 \cdot 0 = 0 = a_n$.

b) $-3 \cdot 1 + 4 \cdot 1 = 1 = a_n$.

c) $-3(-4)^{n-1} + 4(-4)^{n-2} = (-4)^{n-2}(-3 \cdot (-4) + 4) = 16(-4)^{n-2} = (-4)^2(-4)^{n-2} = (-4)^n$.

d) By (b) and (c), $2(-4)^n + 3$ is a linear combination of two solutions, so applying the recurrence term by term gives $2(-4)^n + 3 = a_n$. Directly,

$$
-3\left(2(-4)^{n-1} + 3\right) + 4\left(2(-4)^{n-2} + 3\right)
= 2\left(-3(-4)^{n-1} + 4(-4)^{n-2}\right) + (-9 + 12)
= 2(-4)^n + 3.
$$
