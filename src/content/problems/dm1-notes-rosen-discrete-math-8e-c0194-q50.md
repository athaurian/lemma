---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q50"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 50
question_label: "2.5 #2"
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

a) the integers greater than 10

b) the odd negative integers

c) the integers with absolute value less than 1,000,000

d) the real numbers between 0 and 2

e) the set $A \times \mathbb{Z}^+$ where $A = \{2, 3\}$

f) the integers that are multiples of 10

## Hint

Translate each set into a list you can index by $1, 2, 3, \dots$, and remember that any interval of positive length is uncountable.

## Solution

a) Countably infinite: $f(n) = n + 10$ lists $11, 12, 13, \dots$

b) Countably infinite: $f(n) = -(2n - 1)$ lists $-1, -3, -5, \dots$

c) Finite: the values $-999999, \dots, 999999$, so $1{,}999{,}999$ elements.

d) Uncountable: for example $x \mapsto 2x$ is a bijection from $(0,1)$ to $(0,2)$.

e) Countably infinite: $f(2n-1) = (2, n)$ and $f(2n) = (3, n)$ for $n \ge 1$.

f) Countably infinite: $f(1) = 0$, $f(2k) = 10k$, $f(2k+1) = -10k$ for $k \ge 1$, listing $0, 10, -10, 20, -20, \dots$
