---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q37"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q37.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many strings with seven or more characters can be formed from the letters in EVERGREEN?

## Hint

EVERGREEN has 9 letters: four E's, two R's, and one each of V, G, N. Sum multinomial counts over lengths 7, 8, and 9.

## Solution

The available letters are E (at most 4), R (at most 2), V, G, N (at most 1 each). For length $k$, valid count vectors $(e,r,v,g,n)$ contribute

$$\sum \frac{k!}{e!\,r!\,v!\,g!\,n!}.$$

**Length 9** uses every letter: $\dfrac{9!}{4!\,2!} = 7560$.

**Length 8** drops one letter:
- drop E: $\dfrac{8!}{3!\,2!} = 3360$,
- drop R: $\dfrac{8!}{4!} = 1680$,
- drop V, G, or N: $\dfrac{8!}{4!\,2!} = 840$ each, giving $2520$.

Total for length 8: $3360 + 1680 + 2520 = 7560$.

**Length 7** sums over the 12 valid count vectors:
$$1260+420+840+420+420+210+105+105+210+210+210+105 = 4515.$$

The grand total is $7560 + 7560 + 4515 = \boxed{19635}$.
