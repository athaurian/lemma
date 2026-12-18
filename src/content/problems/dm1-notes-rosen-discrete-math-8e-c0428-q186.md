---
id: dm1-notes-rosen-discrete-math-8e-c0428-q186
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities
paper_slug: dm1-notes-rosen-discrete-math-8e-c0428
question_number: 11
question_label: 6.4 Exercise 11
points: null
language: en
topics:
- permutations-and-combinations
proposed_topics:
- binomial-coefficients
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q186.py
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 467)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0428-q185
---

## Problem

Use the binomial theorem to expand $(3x^4 - 2y^3)^5$ into a sum of terms of the form $cx^ay^b$, where $c$ is a real number and $a$ and $b$ are nonnegative integers.

## Hint

$\sum_{j=0}^{5}\binom{5}{j}(3x^4)^{5-j}(-2y^3)^j$.

## Solution

$$
\begin{aligned}
(3x^4 - 2y^3)^5 &= \sum_{j=0}^{5}\binom{5}{j}(3x^4)^{5-j}(-2y^3)^j\\
&= \boxed{243x^{20} - 810x^{16}y^3 + 1080x^{12}y^6 - 720x^8y^9 + 240x^4y^{12} - 32y^{15}}.
\end{aligned}
$$
