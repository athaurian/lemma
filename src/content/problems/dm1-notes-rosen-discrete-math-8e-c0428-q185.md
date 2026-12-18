---
id: dm1-notes-rosen-discrete-math-8e-c0428-q185
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 10
question_label: 6.4 Exercise 10
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q185.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0428-q186
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q186
---

## Problem

Use the binomial theorem to expand $(3x - y^2)^4$ into a sum of terms of the form $cx^ay^b$, where $c$ is a real number and $a$ and $b$ are nonnegative integers.

## Hint

$\sum_{j=0}^{4}\binom{4}{j}(3x)^{4-j}(-y^2)^j$.

## Solution

$$
\begin{aligned}
(3x - y^2)^4 &= \sum_{j=0}^{4}\binom{4}{j}(3x)^{4-j}(-y^2)^j\\
&= \boxed{81x^4 - 108x^3y^2 + 54x^2y^4 - 12xy^6 + y^8}.
\end{aligned}
$$
