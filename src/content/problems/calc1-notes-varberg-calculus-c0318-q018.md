---
id: calc1-notes-varberg-calculus-c0318-q018
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 18
question_label: '18'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q018.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q017
- calc1-notes-varberg-calculus-c0318-q016
- calc1-notes-varberg-calculus-c0318-q015
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 11-14 / 15-16.** In Problems 11-14, determine an $n$ so that the Trapezoidal Rule will approximate the integral with an error $E_n$ satisfying $|E_n| \le 0.01$. Then, using that $n$, approximate the integral.

14. $\int_1^3 e^x\,dx$

## Hint

Bound the error with the appropriate formula from Theorem A, using the maximum of the relevant derivative on the interval.

## Solution

For $f$ on the given interval, $f''(x) = e^x$, whose largest absolute value is $e^3$. By Theorem A,

$$|E_n| \le \frac{8}{12n^2}e^3 \le 0.01$$

so $n^2 \ge \frac{800}{12}e^3 \approx 1339.4$, hence $n = \boxed{37}$. With that $n$, the Trapezoidal Rule gives

$$\int \approx \boxed{17.371484}.$$
