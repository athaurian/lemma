---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q36"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 36
question_label: "36"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q36.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many strings with five or more characters can be formed from the letters in SEERESS?

## Hint

SEERESS has three S's, three E's, and one R. Count strings of lengths 5, 6, and 7 separately.

## Solution

The available letters are S (at most 3), E (at most 3), R (at most 1).

**Length 7** uses every letter: $\dfrac{7!}{3!\,3!\,1!} = 140$.

**Length 6** drops one letter:
- drop S: $\dfrac{6!}{2!\,3!} = 60$,
- drop E: $\dfrac{6!}{3!\,2!} = 60$,
- drop R: $\dfrac{6!}{3!\,3!} = 20$.

Total for length 6: $140$.

**Length 5**, by counts $(s,e,r)$:
- with $r=1$: $(1,3)$, $(2,2)$, $(3,1)$ contribute $20+30+20 = 70$,
- with $r=0$: $(2,3)$, $(3,2)$ contribute $10+10 = 20$.

Total for length 5: $90$.

The grand total is $140 + 140 + 90 = \boxed{370}$.
