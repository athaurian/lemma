---
id: calc1-notes-varberg-calculus-c0318-q020
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 20
question_label: '20'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q020.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q019
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 11-14 / 15-16.** In Problems 15-16, determine an $n$ so that the Parabolic Rule will approximate the integral with an error $E_n$ satisfying $|E_n| \le 0.01$. Then, using that $n$, approximate the integral.

16. $\int_4^8 \sqrt{2x+1}\,dx$

## Hint

Bound the error with the appropriate formula from Theorem A, using the maximum of the relevant derivative on the interval.

## Solution

For $f$ on the given interval, $f^{(4)}(x) = -15(2x+1)^{-7/2}$, whose largest absolute value is $\frac{15}{2187}$. By Theorem A,

$$|E_n| \le \frac{1024}{180n^4}\cdot\frac{15}{2187} \le 0.01$$

so $n^4 \ge \frac{15360}{3936.6} \approx 3.902$, hence $n = \boxed{2}$. With that $n$, the Parabolic Rule gives

$$\int \approx \boxed{14.363540}.$$
