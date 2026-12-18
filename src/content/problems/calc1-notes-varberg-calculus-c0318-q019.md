---
id: calc1-notes-varberg-calculus-c0318-q019
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 19
question_label: '19'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q019.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q020
duplicate_of: calc1-notes-varberg-calculus-c0318-q020
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 11-14 / 15-16.** In Problems 15-16, determine an $n$ so that the Parabolic Rule will approximate the integral with an error $E_n$ satisfying $|E_n| \le 0.01$. Then, using that $n$, approximate the integral.

15. $\int_1^3 \frac{1}{x}\,dx$

## Hint

Bound the error with the appropriate formula from Theorem A, using the maximum of the relevant derivative on the interval.

## Solution

For $f$ on the given interval, $f^{(4)}(x) = \frac{24}{x^5}$, whose largest absolute value is $24$. By Theorem A,

$$|E_n| \le \frac{32}{180n^4}\cdot 24 = \frac{64}{15n^4} \le 0.01$$

so $n^4 \ge \frac{6400}{15} \approx 426.7$, hence $n = \boxed{6}$. With that $n$, the Parabolic Rule gives

$$\int \approx \boxed{1.098942}.$$
