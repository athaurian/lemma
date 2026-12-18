---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q148"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.3 - Permutations and Combinations"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 21
question_label: "6.3 Exercise 21"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q148.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 458)"
rubric_files: []
has_diagram: false
---

## Problem

How many permutations of the letters ABCDEFG contain

a) the string BCD?

b) the string CFGA?

c) the strings BA and GF?

d) the strings ABC and DE?

e) the strings ABC and CDE?

f) the strings CBA and BED?

## Hint

Treat each required string as one block and permute the blocks; when two strings overlap, merge them into one block.

## Solution

a) Block BCD plus A, E, F, G: $5! = \boxed{120}$.

b) Block CFGA plus B, D, E: $4! = \boxed{24}$.

c) Blocks BA and GF plus C, D, E: $5! = \boxed{120}$.

d) Blocks ABC and DE plus F, G: $4! = \boxed{24}$.

e) ABC and CDE overlap in C, forcing the block ABCDE plus F, G: $3! = \boxed{6}$.

f) CBA ends in A while BED starts with B, and the single B would have to be both immediately before A and immediately before E, which is impossible: $\boxed{0}$.
