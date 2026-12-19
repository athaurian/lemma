---
id: calc1-notes-varberg-calculus-c0318-q091
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 10
question_label: '10'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q091.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

10. $\int_2^3 \frac{y^2-1}{(y^3-3y)^2}\,dy$

## Hint

The derivative of $y^3-3y$ is $3y^2-3 = 3(y^2-1)$.

## Solution

Since $\frac{d}{dy}(y^3-3y) = 3(y^2-1)$, substitute $u=y^3-3y$, $du=3(y^2-1)\,dy$:

$$\int_2^3 \frac{y^2-1}{(y^3-3y)^2}dy = \frac13\int u^{-2}du = \left[-\frac{1}{3u}\right].$$

At $y=2$, $u=2$. At $y=3$, $u=18$. So the value is $\frac13\left(\frac12-\frac1{18}\right) = \boxed{\frac{4}{27}} \approx 0.1481.$
