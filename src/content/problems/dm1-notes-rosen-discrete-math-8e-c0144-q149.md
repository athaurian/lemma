---
id: dm1-notes-rosen-discrete-math-8e-c0144-q149
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)
paper_slug: rosen-dm-8e-s2.3
question_number: 23
question_label: '23'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q148
---

## Problem

23. Determine whether each of these functions is a bijection from $\mathbb{R}$ to $\mathbb{R}$.

a) $f(x) = 2x + 1 \quad$ b) $f(x) = x^2 + 1 \quad$ c) $f(x) = x^3 \quad$ d) $f(x) = (x^2 + 1)/(x^2 + 2)$

## Hint

Check the three requirements: total on $\mathbb{R}$, one-to-one, onto. For (d) note $f(x) = f(-x)$ and $0 < f(x) < 1$.

## Solution

a) $f(x) = 2x + 1$: bijection (inverse $(y - 1)/2$).

b) $f(x) = x^2 + 1$: not a bijection ($f(1) = f(-1)$, and values are $\ge 1$, never negative).

c) $f(x) = x^3$: bijection (strictly increasing, odd power attains every real).

d) $f(x) = (x^2+1)/(x^2+2)$: not a bijection ($f(x) = f(-x)$, and $1/2 \le f(x) < 1$, so e.g. 0 is not attained).
