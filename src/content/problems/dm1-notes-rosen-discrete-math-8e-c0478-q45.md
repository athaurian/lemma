---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q45"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q45.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to deal hands of five cards to each of six players from a deck containing 48 different cards?

## Hint

Deal five cards to each player in turn. The 18 undealt cards are irrelevant.

## Solution

The six hands take 30 of the 48 cards, leaving 18. Dealing one hand at a time gives

$$\binom{48}{5}\binom{43}{5}\binom{38}{5}\binom{33}{5}\binom{28}{5}\binom{23}{5} = \frac{48!}{(5!)^6\,18!} = \boxed{649352163073816339512038979194880}.$$
