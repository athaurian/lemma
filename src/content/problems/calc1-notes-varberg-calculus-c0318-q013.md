---
id: calc1-notes-varberg-calculus-c0318-q013
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 13
question_label: '13'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q013.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q014
- calc1-notes-varberg-calculus-c0318-q012
- calc1-notes-varberg-calculus-c0318-q011
duplicate_of: calc1-notes-varberg-calculus-c0318-q014
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 7-10.** In Problems 7-10, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) midpoint Riemann sum, (4) Trapezoidal Rule, (5) Parabolic Rule with $n = 4, 8, 16$. Present your approximations in a table like this:

| | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| $n = 4$ | | | | | |
| $n = 8$ | | | | | |
| $n = 16$ | | | | | |

9. $\int_0^2 e^{-x^2/2}\,dx$

## Hint

Choose the grid points for each $n$ and apply the five rules. The Parabolic Rule uses only even $n$.

## Solution

With $h = (b-a)/n$ the five methods produce:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| 4 | 1.406840 | 0.974508 | 1.199086 | 1.190674 | 1.196166 |
| 8 | 1.302963 | 1.086797 | 1.196992 | 1.194880 | 1.196282 |
| 16 | 1.249977 | 1.141894 | 1.196464 | 1.195936 | 1.196288 |

As a check: There is no elementary antiderivative; numerically $\int_0^2 e^{-x^2/2}\,dx \approx 1.196288$

and the Parabolic Rule converges to it fastest.
