---
id: dm1-notes-rosen-discrete-math-8e-c0478-q66
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)
paper_slug: dm1-notes-rosen-discrete-math-8e-c0478
question_number: 66
question_label: '66'
points: null
language: en
topics:
- permutations-and-combinations
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q66.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q178
---

## Problem

Find the expansion of $(x + y + z)^4$.

## Hint

Use the Multinomial Theorem: sum over triples of exponents with total 4, with coefficient $4!/(n_1!n_2!n_3!)$.

## Solution

By the Multinomial Theorem,

$$(x+y+z)^4 = \sum_{a+b+c=4} \frac{4!}{a!\,b!\,c!}\, x^a y^b z^c.$$

Collecting the terms:

$$\boxed{x^4 + y^4 + z^4 + 4x^3y + 4x^3z + 4xy^3 + 4y^3z + 4xz^3 + 4yz^3 + 6x^2y^2 + 6x^2z^2 + 6y^2z^2 + 12x^2yz + 12xy^2z + 12xyz^2}.$$

There are $\binom{4+3-1}{2} = 15$ terms, matching the exponent triples with sum 4.
