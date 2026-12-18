---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q032"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 32
question_label: "6.1 Exercise 32"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q032.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many strings of eight uppercase English letters are there

a) if letters can be repeated?

b) if no letter can be repeated?

c) that start with X, if letters can be repeated?

d) that start with X, if no letter can be repeated?

e) that start and end with X, if letters can be repeated?

f) that start with the letters BO (in that order), if letters can be repeated?

g) that start and end with the letters BO (in that order), if letters can be repeated?

h) that start or end with the letters BO (in that order), if letters can be repeated?

## Hint

Fix the constrained positions, then multiply the choices for the free positions. For part (h) use inclusion-exclusion with the counts from (f) and (g).

## Solution

a) $26^8 = \boxed{208{,}827{,}064{,}576}$.

b) $P(26, 8) = 26 \cdot 25 \cdots 19 = \boxed{62{,}990{,}928{,}000}$.

c) $26^7 = \boxed{8{,}031{,}810{,}176}$.

d) $P(25, 7) = 25 \cdot 24 \cdots 19 = \boxed{2{,}422{,}728{,}000}$.

e) $26^6 = \boxed{308{,}915{,}776}$.

f) $26^6 = \boxed{308{,}915{,}776}$.

g) $26^4 = \boxed{456{,}976}$.

h) By inclusion-exclusion, $26^6 + 26^6 - 26^4 = \boxed{617{,}374{,}576}$.
