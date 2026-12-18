---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q52"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 52
question_label: "2.5 #4"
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

Determine whether each of these sets is countable or uncountable. For those that are countably infinite, exhibit a one-to-one correspondence between the set of positive integers and that set.

a) integers not divisible by 3

b) integers divisible by 5 but not by 7

c) the real numbers with decimal representations consisting of all 1s

d) the real numbers with decimal representations of all 1s or 9s

## Hint

Infinite subsets of $\mathbb{Z}$ are countably infinite. A set of reals whose decimal digits range over at least two choices at infinitely many positions is uncountable.

## Solution

a) Countably infinite: it is an infinite subset of $\mathbb{Z}$, listed for example as $1, -1, 2, -2, 4, -4, 5, -5, \dots$

b) Countably infinite: it is an infinite subset of $\mathbb{Z}$ (it contains $5, -5, 10, -10, \dots$ but not $35$).

c) Countably infinite: every such number has the form $k + \frac19$ with $k \in \mathbb{Z}$ (the integer part is arbitrary and the fractional part is $0.111\dots = \frac19$), so $f$ mapping $n$ to a number indexed by its integer part is a bijection.

d) Uncountable: decimal expansions whose every digit is 1 or 9 form an uncountable family (excluding expansions ending in all 9s removes the only ambiguity), so the set has the cardinality of the reals.
