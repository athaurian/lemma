---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q154"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 27
question_label: "6.3 Exercise 27"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q154.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

One hundred tickets, numbered $1, 2, 3, \ldots, 100$, are sold to 100 different people for a drawing. Four different prizes are awarded, including a grand prize (a trip to Tahiti). How many ways are there to award the prizes if

a) there are no restrictions?

b) the person holding ticket 47 wins the grand prize?

c) the person holding ticket 47 wins one of the prizes?

d) the person holding ticket 47 does not win a prize?

e) the people holding tickets 19 and 47 both win prizes?

f) the people holding tickets 19, 47, and 73 all win prizes?

g) the people holding tickets 19, 47, 73, and 97 all win prizes?

h) none of the people holding tickets 19, 47, 73, and 97 wins a prize?

i) the grand prize winner is a person holding ticket 19, 47, 73, or 97?

j) the people holding tickets 19 and 47 win prizes, but the people holding tickets 73 and 97 do not win prizes?

## Hint

Award the four distinct prizes in order, so the basic count is $P(100,4)$; fix whoever is constrained and permute the rest.

## Solution

a) $P(100,4) = \boxed{94{,}109{,}400}$

b) Fix the grand prize, then $P(99,3) = \boxed{941{,}094}$

c) 47 wins one of 4 prizes, the rest are ordered among the others: $4 \cdot P(99,3) = \boxed{3{,}764{,}376}$

d) $P(99,4) = \boxed{90{,}345{,}024}$

e) Assign 19 and 47 two of the prizes ($4 \cdot 3 = 12$ ways), then $P(98,2) = 9506$: $\boxed{114{,}072}$

f) Assign prizes to 19, 47, 73 ($4 \cdot 3 \cdot 2 = 24$), then 98 choices: $\boxed{2352}$

g) $4! = \boxed{24}$

h) $P(96,4) = \boxed{79{,}727{,}040}$

i) $4 \cdot P(99,3) = \boxed{3{,}764{,}376}$

j) Assign prizes to 19 and 47 ($12$ ways), then the other two prizes come from the remaining 96 people in order: $12 \cdot P(96,2) = \boxed{109{,}440}$
