---
id: dm1-notes-rosen-discrete-math-8e-c0428-q184
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 9
question_label: 6.4 Exercise 9
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q184.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 466)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q183
---

## Problem

What is the coefficient of $x^{101}y^{99}$ in the expansion of $(2x - 3y)^{200}$?

## Hint

Use $\binom{200}{99}(2x)^{101}(-3y)^{99}$.

## Solution

$$\binom{200}{99} 2^{101} (-3)^{99} = \boxed{-\binom{200}{99} 2^{101} 3^{99}}.$$
