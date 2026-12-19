---
id: calc1-notes-varberg-calculus-c0318-q095
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 14
question_label: '14'
points: null
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q095.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
- The printed integrand has no elementary antiderivative; the answer is given numerically.
---

## Problem

14. $\int_1^2 \frac{\cosh 2z}{2z}\,dz$

## Hint

Substitute $u=2z$ and see what the integrand becomes.

## Solution

With $u=2z$, $dz=du/2$:

$$\int_1^2 \frac{\cosh 2z}{2z}dz = \frac12\int_2^4 \frac{\cosh u}{u}\,du.$$

The antiderivative $\frac12\operatorname{Chi}(u)$ (where $\operatorname{Chi}$ is the hyperbolic cosine integral) is not elementary; equivalently, use $\frac{\cosh u}{u} = \frac1u+\frac{u}{2!}+\frac{u^3}{4!}+\cdots$. Numerically,

$$\frac12\int_2^4\frac{\cosh u}{u}du \approx \boxed{3.68044}.$$
