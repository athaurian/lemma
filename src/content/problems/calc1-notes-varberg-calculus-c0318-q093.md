---
id: calc1-notes-varberg-calculus-c0318-q093
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 12
question_label: '12'
points: null
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q093.py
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

12. $\int_1^5 \frac{y^2+y+1}{2y^3+3y^2+6y}\,dy$

## Hint

Look for a combination of $\frac{u'}{u}$ and a completed-square term in the denominator.

## Solution

The denominator is $y(2y^2+3y+6)$. Decomposing,

$$\frac{y^2+y+1}{y(2y^2+3y+6)} = \frac{1/6}{y}+\frac{\frac23y+\frac12}{2y^2+3y+6},$$

and the second numerator is $\frac16(4y+3)$, exactly $\frac16$ times the derivative of $2y^2+3y+6$. Hence

$$\int\left(\frac{1/6}{y}+\frac{(1/6)(4y+3)}{2y^2+3y+6}\right)dy = \frac16\ln\left|y(2y^2+3y+6)\right|.$$

Evaluating from $1$ to $5$:

$$\boxed{\frac16\ln\frac{355}{11}} \approx 0.5790.$$
