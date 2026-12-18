---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q35"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q35.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different strings can be made from the letters in ORONO, using some or all of the letters?

## Hint

ORONO has three O's, one R, and one N. Sum the multiset arrangements over all nonempty lengths up to five.

## Solution

The available letters are O (at most 3), R (at most 1), and N (at most 1). For each length $k$, a string is determined by counts $(o,r,n)$ with $o \le 3$, $r \le 1$, $n \le 1$, and $o+r+n = k$, and each count triple contributes $k!/(o!\,r!\,n!)$ strings.

- $k=1$: O, R, N, giving 3.
- $k=2$: OO contributes 1, and each of OR, ON, RN contributes 2, giving $1+2+2+2 = 7$.
- $k=3$: OOO contributes 1, OOR and OON contribute 3 each, ORN contributes 6, giving $1+3+3+6 = 13$.
- $k=4$: OOOR and OOON contribute 4 each, OORN contributes $4!/2! = 12$, giving $4+4+12 = 20$.
- $k=5$: OOORN contributes $5!/3! = 20$.

The total is $3+7+13+20+20 = \boxed{63}$.
