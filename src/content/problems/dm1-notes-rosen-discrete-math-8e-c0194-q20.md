---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 20
question_label: "2.4 #20"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q20.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 201)"
has_diagram: false
---

## Problem

Assume that the population of the world in 2017 was 7.6 billion and is growing at the rate of 1.12% a year.

a) Set up a recurrence relation for the population of the world $n$ years after 2017.

b) Find an explicit formula for the population of the world $n$ years after 2017.

c) What will the population of the world be in 2050?

## Hint

Each year the population is multiplied by $1 + 0.0112 = 1.0112$. The year 2050 is $n = 33$ years after 2017.

## Solution

a) Let $P_n$ be the population $n$ years after 2017, in billions. Then $P_n = \boxed{1.0112\,P_{n-1}}$ for $n \ge 1$, with $P_0 = 7.6$.

b) $P_n = \boxed{7.6 \cdot (1.0112)^n}$ billion.

c) In 2050, $n = 2050 - 2017 = 33$, so $P_{33} = 7.6 \cdot (1.0112)^{33} \approx \boxed{10.98}$ billion (about $1.0976 \times 10^{10}$ people).
