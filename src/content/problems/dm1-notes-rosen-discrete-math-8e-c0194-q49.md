---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q49"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 49
question_label: "2.5 #1"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Determine whether each of these sets is finite, countably infinite, or uncountable. For those that are countably infinite, exhibit a one-to-one correspondence between the set of positive integers and that set.

a) the negative integers

b) the even integers

c) the integers less than 100

d) the real numbers between 0 and $\frac12$

e) the positive integers less than 1,000,000,000

f) the integers that are multiples of 7

## Hint

A set is finite when it has finitely many elements, countably infinite when it can be listed as a sequence, and uncountable when it has the cardinality of the reals (any interval of positive length is uncountable).

## Solution

a) Countably infinite: $f(n) = -n$ is a bijection from $\mathbb{Z}^+$ to the negative integers.

b) Countably infinite: $f(1) = 0$, $f(2k) = 2k$, $f(2k+1) = -2k$ for $k \ge 1$, listing $0, 2, -2, 4, -4, \dots$

c) Countably infinite: $f(n) = 100 - n$ lists $99, 98, 97, \dots$

d) Uncountable: $(0, \frac12)$ has the cardinality of the reals (for instance $x \mapsto x/2$ is a bijection from $(0,1)$).

e) Finite: it has $999{,}999{,}999$ elements.

f) Countably infinite: list $0, 7, -7, 14, -14, \dots$, that is, $f(1) = 0$, $f(2k) = 7k$, $f(2k+1) = -7k$ for $k \ge 1$.
