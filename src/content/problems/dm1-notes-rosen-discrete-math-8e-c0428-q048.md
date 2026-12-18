---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q048"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 48
question_label: "6.1 Exercise 48"
points: null
language: "en"
topics:
  - "counting-rules"
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q048.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

In how many ways can a photographer at a wedding arrange 6 people in a row from a group of 10 people, where the bride and the groom are among these 10 people, if

a) the bride must be in the picture?

b) both the bride and groom must be in the picture?

c) exactly one of the bride and the groom is in the picture?

## Hint

Choose the people first, then order the chosen six.

## Solution

a) Choose 5 of the other 9 people: $\binom{9}{5} \cdot 6! = 126 \cdot 720 = \boxed{90{,}720}$.

b) Choose 4 of the other 8: $\binom{8}{4} \cdot 6! = 70 \cdot 720 = \boxed{50{,}400}$.

c) Choose which of the bride and groom (2), choose 5 of the other 8: $2 \cdot \binom{8}{5} \cdot 6! = 2 \cdot 56 \cdot 720 = \boxed{80{,}640}$.
