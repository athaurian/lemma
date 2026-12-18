---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q55"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 55
question_label: "55"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q55.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to put six temporary employees into four identical offices so that there is at least one temporary employee in each of these four offices?

## Hint

Partition six distinct people into exactly four nonempty blocks: the Stirling number $S(6,4)$.

## Solution

The offices are indistinguishable and none may be empty, so the count is the Stirling number

$$S(6,4) = \frac{1}{4!}\sum_{j=0}^{4}(-1)^j\binom{4}{j}(4-j)^6 = \frac{4096 - 2916 + 384 - 4}{24} = \frac{1560}{24} = \boxed{65}.$$
