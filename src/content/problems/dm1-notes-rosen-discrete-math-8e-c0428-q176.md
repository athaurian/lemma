---
id: dm1-notes-rosen-discrete-math-8e-c0428-q176
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 1
question_label: 6.4 Exercise 1
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q176.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 466)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0428-q177
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q177
---

## Problem

Find the expansion of $(x + y)^4$

a) using combinatorial reasoning, as in Example 1.

b) using the binomial theorem.

## Hint

Each term $x^{4-j}y^j$ comes from choosing $y$ in $j$ of the four factors: $\binom{4}{j}$ ways.

## Solution

a) In $(x+y)^4 = (x+y)(x+y)(x+y)(x+y)$ a term $x^{4-j}y^j$ arises by choosing $y$ from $j$ of the factors and $x$ from the other $4-j$, which can be done in $\binom{4}{j}$ ways. Hence
$$(x+y)^4 = \boxed{x^4 + 4x^3y + 6x^2y^2 + 4xy^3 + y^4}.$$

b) By the binomial theorem, $(x+y)^4 = \sum_{j=0}^{4}\binom{4}{j}x^{4-j}y^j$, which gives the same expansion.
