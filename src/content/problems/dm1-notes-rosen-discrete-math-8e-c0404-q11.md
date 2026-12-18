---
id: dm1-notes-rosen-discrete-math-8e-c0404-q11
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 404-421)
paper_slug: dm1-rosen-8e-c0404
question_number: 11
question_label: '5.3 #60'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0404-q12
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0404-q12
---

## Problem

60. Show that each of these proposed recursive definitions of a function on the set of positive integers does not produce a well-defined function.

a) $F(n) = 1 + F(\lfloor n/2 \rfloor)$ for $n \ge 1$ and $F(1) = 1$.

b) $F(n) = 1 + F(n-3)$ for $n \ge 2$, $F(1) = 2$, and $F(2) = 3$.

c) $F(n) = 1 + F(n/2)$ for $n \ge 2$, $F(1) = 1$, and $F(2) = 2$.

d) $F(n) = 1 + F(n/2)$ if $n$ is even and $n \ge 2$, $F(n) = 1 - F(n-1)$ if $n$ is odd, and $F(1) = 1$.

e) $F(n) = 1 + F(n/2)$ if $n$ is even and $n \ge 2$, $F(n) = F(3n-1)$ if $n$ is odd and $n \ge 3$, and $F(1) = 1$.

## Hint

For each part, find an argument $n$ where the clauses are ambiguous, contradict each other, call $F$ outside the positive integers, or lead to an infinite regress.

## Solution

a) For $n = 1$ the recursive clause reads $F(1) = 1 + F(\lfloor 1/2 \rfloor) = 1 + F(0)$, but $0$ is not a positive integer, so $F(0)$ is never defined. (It also conflicts with the given $F(1) = 1$.)

b) For $n = 2$ the recursive clause reads $F(2) = 1 + F(-1)$, but $-1$ is not a positive integer. So $F(2)$ is both given as $3$ and not computable.

c) For odd $n \ge 3$, $n/2$ is not an integer, so the clause calls $F$ at an argument outside the domain. For example $F(3) = 1 + F(3/2)$ needs $F(3/2)$, which is undefined.

d) For $n = 1$ the odd clause reads $F(1) = 1 - F(0)$, but $F(0)$ is not defined, and this also contradicts the given $F(1) = 1$. So $F(1)$ is ambiguous.

e) The recursion never terminates on some inputs. For $n = 5$,
$$F(5) = F(14) = 1 + F(7) = 1 + F(20) = 2 + F(10) = 3 + F(5),$$
which would force $F(5) = 3 + F(5)$, impossible. So no function satisfies all the clauses.
