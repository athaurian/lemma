---
id: calc1-notes-varberg-calculus-c0318-q012
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 12
question_label: '12'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q012.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q014
- calc1-notes-varberg-calculus-c0318-q013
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

8. $\int_1^3 \frac{1}{x}\,dx$

## Hint

Choose the grid points for each $n$ and apply the five rules. The Parabolic Rule uses only even $n$.

## Solution

With $h = (b-a)/n$ the five methods produce:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| 4 | 1.283333 | 0.950000 | 1.089755 | 1.116667 | 1.100000 |
| 8 | 1.186544 | 1.019877 | 1.096325 | 1.103211 | 1.098725 |
| 16 | 1.141434 | 1.058101 | 1.098035 | 1.099768 | 1.098620 |

As a check, the exact value is

$$\int_1^3 \frac{dx}{x} = \left[\ln x\right]_1^3 = \ln 3 \approx 1.098612$$

and the Parabolic Rule converges to it fastest.
