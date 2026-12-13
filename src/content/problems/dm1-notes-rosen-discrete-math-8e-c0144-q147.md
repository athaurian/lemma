---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q147"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

21. Give an explicit formula for a function from the set of integers to the set of positive integers that is

a) one-to-one, but not onto.

b) onto, but not one-to-one.

c) one-to-one and onto.

d) neither one-to-one nor onto.

## Hint

Start from the standard bijection between $\mathbb{Z}$ and the positive integers: $f(n) = 2n + 1$ for $n \ge 0$ and $f(n) = -2n$ for $n < 0$. Then modify it: shift it to lose a value for (a), collapse values for (b), or flatten it for (d).

## Solution

Let $\mathbb{Z}^+ = \{1, 2, 3, \ldots\}$. The standard bijection is
$g(n) = 2n + 1$ for $n \ge 0$, $g(n) = -2n$ for $n < 0$ (values $1, 2, 3, 4, \ldots$).

a) $f(n) = \boxed{g(n) + 1}$: one-to-one, but 1 is never attained (not onto).

b) $f(n) = \boxed{1}$ for $n \le 0$ and $f(n) = \boxed{n}$ for $n \ge 1$: onto, but $f(-1) = f(0) = 1$ (not one-to-one).

c) $f(n) = \boxed{g(n)}$: one-to-one and onto.

d) $f(n) = \boxed{1}$ for all $n$: neither one-to-one nor onto.
