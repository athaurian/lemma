---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q149"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 22
question_label: "6.3 Exercise 22"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q149.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many permutations of the letters ABCDEFGH contain

a) the string ED?

b) the string CDE?

c) the strings BA and FGH?

d) the strings AB, DE, and GH?

e) the strings CAB and BED?

f) the strings BCA and ABF?

## Hint

Merge each required string into a block, joining blocks that overlap, and permute the resulting objects.

## Solution

a) Block ED plus A, B, C, F, G, H: $7! = \boxed{5040}$.

b) Block CDE plus A, B, F, G, H: $6! = \boxed{720}$.

c) Blocks BA and FGH plus C, D, E: $5! = \boxed{120}$.

d) Blocks AB, DE, GH plus C, F: $5! = \boxed{120}$.

e) CAB and BED overlap in B, forcing CABED plus F, G, H: $4! = \boxed{24}$.

f) BCA and ABF would have to overlap in A, but then B would occur both at the start of BCA and inside ABF, which is impossible in a permutation: $\boxed{0}$.
