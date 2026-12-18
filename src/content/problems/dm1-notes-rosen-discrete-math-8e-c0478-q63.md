---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q63"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 63
question_label: "63"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q63.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Starred exercise in the source."
---

## Problem

Suppose that a weapons inspector must inspect each of five different sites twice, visiting one site per day. The inspector is free to select the order in which to visit these sites, but cannot visit site $X$, the most suspicious site, on two consecutive days. In how many different orders can the inspector visit these sites?

## Hint

Count all orders of the multiset $\{A,A,B,B,C,C,D,D,X,X\}$ and subtract those where the two $X$ visits are adjacent.

## Solution

The inspector spends 10 days, visiting each of the five sites twice. All orders number

$$\frac{10!}{(2!)^5} = 113400.$$

For orders with the two $X$ visits on consecutive days, treat $XX$ as one block. The block together with the four pairs gives 9 objects with multiplicities $2,2,2,2,1$, so

$$\frac{9!}{(2!)^4} = 22680.$$

Hence the number of valid orders is

$$113400 - 22680 = \boxed{90720}.$$
