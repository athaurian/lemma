---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q146"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 20
question_label: "20"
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

20. Give an example of a function from $\mathbb{N}$ to $\mathbb{N}$ that is

a) one-to-one but not onto.

b) onto but not one-to-one.

c) both onto and one-to-one (but different from the identity function).

d) neither one-to-one nor onto.

## Hint

Try simple formulas: shifting ($n + 1$), halving ($\lfloor n/2 \rfloor$), a swap, and a constant.

## Solution

Here $\mathbb{N} = \{0, 1, 2, \ldots\}$.

a) $f(n) = \boxed{n + 1}$: distinct inputs give distinct outputs, but 0 is not in the range.

b) $f(n) = \boxed{\lfloor n/2 \rfloor}$: every $k$ is hit ($n = 2k$), but $f(0) = f(1) = 0$.

c) $f(n) = n + 1$ for even $n$ and $f(n) = n - 1$ for odd $n$ (swap $2k \leftrightarrow 2k+1$): a bijection different from the identity.

d) $f(n) = \boxed{0}$: not one-to-one ($f(0) = f(1)$) and not onto (1 is not in the range).
