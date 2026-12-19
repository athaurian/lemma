---
id: calc1-notes-varberg-calculus-c0318-q086
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 5
question_label: '5'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q086.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

5. $\int_2^8 z(2z^2-3)^{1/3}\,dz$

## Hint

Substitute $u=2z^2-3$, so $du=4z\,dz$.

## Solution

With $u=2z^2-3$, $du=4z\,dz$:

$$\int z(2z^2-3)^{1/3}dz = \frac14\int u^{1/3}du = \frac{3}{16}u^{4/3}.$$

So

$$\int_2^8 = \frac{3}{16}\left[125^{4/3}-5^{4/3}\right] = \frac{3}{16}\left(625-5\sqrt[3]{5}\right) = \boxed{\frac{1875}{16}-\frac{15\sqrt[3]{5}}{16}} \approx 115.58.$$
