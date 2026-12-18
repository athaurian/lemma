---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q52"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q52.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute five distinguishable objects into three indistinguishable boxes?

## Hint

Boxes may be empty. Count set partitions of the five objects by the number of blocks, using Stirling numbers of the second kind.

## Solution

A distribution into indistinguishable boxes is a partition of the five distinct objects into at most three blocks. The number is

$$S(5,1) + S(5,2) + S(5,3) = 1 + 15 + 25 = \boxed{41},$$

where $S(5,2) = 2^{4} - 1 = 15$ counts the splits into two nonempty parts and $S(5,3) = \frac{1}{3!}\sum_{j=0}^{3}(-1)^j\binom{3}{j}(3-j)^5 = \frac{243 - 3 \cdot 32 + 3}{6} = 25$.
