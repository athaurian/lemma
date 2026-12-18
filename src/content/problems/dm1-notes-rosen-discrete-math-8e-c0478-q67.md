---
id: dm1-notes-rosen-discrete-math-8e-c0478-q67
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0478
question_number: 67
question_label: '67'
points: null
language: en
topics:
- permutations-and-combinations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q67.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q179
---

## Problem

Find the coefficient of $x^3 y^2 z^5$ in $(x + y + z)^{10}$.

## Hint

The multinomial coefficient for exponents 3, 2, and 5 is $10!/(3!2!5!)$.

## Solution

The exponents sum to $3+2+5 = 10$, so the term $x^3y^2z^5$ occurs with coefficient

$$\frac{10!}{3!\,2!\,5!} = \frac{3628800}{6 \cdot 2 \cdot 120} = \boxed{2520}.$$
