---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q43"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 43
question_label: "43"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q43.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to deal hands of seven cards to each of five players from a standard deck of 52 cards?

## Hint

Deal the hands one player at a time, each time choosing 7 cards from what remains. The 17 undealt cards are irrelevant.

## Solution

The first player receives 7 of 52 cards, the second 7 of 45, and so on:

$$\binom{52}{7}\binom{45}{7}\binom{38}{7}\binom{31}{7}\binom{24}{7} = \frac{52!}{(7!)^5\,17!} = \boxed{69731208959821871249835089602560000}.$$
