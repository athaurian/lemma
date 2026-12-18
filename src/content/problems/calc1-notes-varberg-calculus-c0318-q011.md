---
id: calc1-notes-varberg-calculus-c0318-q011
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 11
question_label: '11'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q011.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q014
- calc1-notes-varberg-calculus-c0318-q013
- calc1-notes-varberg-calculus-c0318-q012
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

7. $\int_1^3 \frac{1}{1+x^2}\,dx$

## Hint

Choose the grid points for each $n$ and apply the five rules. The Parabolic Rule uses only even $n$.

## Solution

With $h = (b-a)/n$ the five methods produce:

| $n$ | LRS | RRS | MRS | Trap | Parabolic |
| --- | --- | --- | --- | --- | --- |
| 4 | 0.572812 | 0.372812 | 0.459067 | 0.472812 | 0.463749 |
| 8 | 0.515939 | 0.415939 | 0.462502 | 0.465939 | 0.463649 |
| 16 | 0.489221 | 0.439221 | 0.463361 | 0.464221 | 0.463648 |

As a check, the exact value is

$$\int_1^3 \frac{dx}{1+x^2} = \left[\arctan x\right]_1^3 = \arctan 3 - \frac{\pi}{4} \approx 0.463648$$

and the Parabolic Rule converges to it fastest.
