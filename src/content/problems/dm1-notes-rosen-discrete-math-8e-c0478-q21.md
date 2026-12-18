---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q21"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 21
question_label: "21"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q21.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A Swedish tour guide has devised a clever way for his clients to recognize him. He owns 13 pairs of shoes of the same style, customized so that each pair has a unique color. How many ways are there for him to choose a left shoe and a right shoe from these 13 pairs

a) without restrictions and which color is on which foot matters?

b) so that the colors of the left and right shoe are different and which color is on which foot matters?

c) so that the colors of the left and right shoe are different but which color is on which foot does not matter?

d) without restrictions, but which color is on which foot does not matter?

## Hint

Distinguish whether the left and right shoes are ordered, and whether the two chosen colors may coincide.

## Solution

There are 13 colors, each available for a left shoe and for a right shoe.

**a)** Choose any of 13 colors for the left shoe and any of 13 for the right shoe: $13 \cdot 13 = \boxed{169}$.

**b)** The colors must differ, so $13$ choices for the left and $12$ for the right: $13 \cdot 12 = \boxed{156}$.

**c)** With different colors and the feet unordered, a choice is just a pair of distinct colors: $\binom{13}{2} = \boxed{78}$.

**d)** With the feet unordered, a choice is a multiset of two colors, repetition allowed: $\binom{13+2-1}{2} = \binom{14}{2} = \boxed{91}$. Equivalently, $13$ choices with both colors equal plus $78$ with distinct colors.
