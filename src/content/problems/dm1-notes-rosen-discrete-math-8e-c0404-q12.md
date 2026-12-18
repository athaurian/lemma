---
id: dm1-notes-rosen-discrete-math-8e-c0404-q12
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 12
question_label: '5.3 #61'
points: null
language: en
topics:
- strong-induction
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 404)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q11
---

## Problem

61. Show that each of these proposed recursive definitions of a function on the set of positive integers does not produce a well-defined function.

a) $F(n) = 1 + F(\lfloor (n+1)/2 \rfloor)$ for $n \ge 1$ and $F(1) = 1$.

b) $F(n) = 1 + F(n-2)$ for $n \ge 2$ and $F(1) = 0$.

c) $F(n) = 1 + F(n/3)$ for $n \ge 3$, $F(1) = 1$, $F(2) = 2$, and $F(3) = 3$.

d) $F(n) = 1 + F(n/2)$ if $n$ is even and $n \ge 2$, $F(n) = 1 + F(n-2)$ if $n$ is odd, and $F(1) = 1$.

e) $F(n) = 1 + F(F(n-1))$ if $n \ge 2$ and $F(1) = 2$.

## Hint

Look for a value that two clauses define differently, a call outside the positive integers, or a definition of $F(n)$ in terms of itself.

## Solution

a) For $n = 1$, $\lfloor (1+1)/2 \rfloor = 1$, so the clause reads $F(1) = 1 + F(1)$, and together with $F(1) = 1$ the value of $F(1)$ is ambiguous.

b) For $n = 2$ the clause reads $F(2) = 1 + F(0)$, but $F(0)$ is not defined because $0$ is not a positive integer.

c) For $n = 3$ the clause reads $F(3) = 1 + F(1) = 2$, which contradicts the given $F(3) = 3$. Also, for $n = 4$, $F(4) = 1 + F(4/3)$ needs $F$ at a non-integer argument.

d) For $n = 1$ the odd clause reads $F(1) = 1 + F(-1)$, but $F(-1)$ is not defined, and this conflicts with the given $F(1) = 1$.

e) For $n = 2$ the clause reads $F(2) = 1 + F(F(1)) = 1 + F(2)$, which would force $F(2) = 1 + F(2)$, impossible.
