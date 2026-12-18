---
id: calc1-notes-varberg-calculus-c0318-q014
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 14
question_label: '14'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q014.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q013
- calc1-notes-varberg-calculus-c0318-q012
- calc1-notes-varberg-calculus-c0318-q011
duplicate_of: null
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

10. $\int_1^3 \ln(x^2+1)\,dx$

## Hint

Choose the grid points for each $n$ and apply the five rules. The Parabolic Rule uses only even $n$.

## Solution

With $h = (b-a)/n$ the five methods produce:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| 4 | 2.731121 | 3.535840 | 3.146148 | 3.133480 | 3.142206 |
| 8 | 2.938634 | 3.340994 | 3.142950 | 3.139814 | 3.141926 |
| 16 | 3.040792 | 3.241972 | 3.142164 | 3.141382 | 3.141905 |

As a check, the exact value is

$$\int_1^3 \ln(x^2+1)\,dx = \left[x\ln(x^2+1) - 2x + 2\arctan x\right]_1^3 = 3\ln 10 - \ln 2 - 4 + 2\arctan 3 - \frac{\pi}{2} \approx 3.141903$$

and the Parabolic Rule converges to it fastest.
