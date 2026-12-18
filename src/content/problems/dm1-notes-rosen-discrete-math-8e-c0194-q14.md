---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q14"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 14
question_label: "2.4 #14"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q14.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 200)"
has_diagram: false
---

## Problem

For each of these sequences find a recurrence relation satisfied by this sequence. (The answers are not unique because there are infinitely many different recurrence relations satisfied by any sequence.)

a) $a_n = 3$

b) $a_n = 2n$

c) $a_n = 2n + 3$

d) $a_n = 5^n$

e) $a_n = n^2$

f) $a_n = n^2 + n$

g) $a_n = n + (-1)^n$

h) $a_n = n!$

## Hint

Compare consecutive terms and look for a rule expressing $a_n$ through earlier terms: constant sequences satisfy $a_n = a_{n-1}$, polynomial sequences have constant differences, and exponential or factorial sequences have multiplicative steps.

## Solution

One valid choice for each part (others exist):

a) $a_n = \boxed{a_{n-1}}$.

b) $a_n = \boxed{a_{n-1} + 2}$.

c) $a_n = \boxed{a_{n-1} + 2}$.

d) $a_n = \boxed{5a_{n-1}}$.

e) $a_n = \boxed{a_{n-1} + 2n - 1}$, since $n^2 - (n-1)^2 = 2n - 1$.

f) $a_n = \boxed{a_{n-1} + 2n}$, since $(n^2 + n) - ((n-1)^2 + (n-1)) = 2n$.

g) $a_n = \boxed{a_{n-2} + 2}$, since $(n + (-1)^n) - ((n-2) + (-1)^{n-2}) = 2$.

h) $a_n = \boxed{n a_{n-1}}$.
