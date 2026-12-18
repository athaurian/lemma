---
id: calc1-notes-varberg-calculus-c0431-q152
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 152
question_label: 'Problem Set 8.4 #18'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q152.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q06
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^{27} \frac{x^{1/3}}{x^{2/3}-9}\,dx$$

## Hint

The integrand is infinite at $x=27$. Substitute $u=x^{1/3}$.

## Solution

Let $u=x^{1/3}$, $dx=3u^2du$; $x=0\Rightarrow u=0$, $x=27\Rightarrow u=3$. Then

$$\int_0^{27}\frac{x^{1/3}}{x^{2/3}-9}dx=\int_0^3\frac{u\cdot 3u^2}{u^2-9}du=3\int_0^3\left(u+\frac{9u}{u^2-9}\right)du.$$

The term $\dfrac{9u}{u^2-9}$ has a nonintegrable singularity at $u=3$ (like $\dfrac{9}{2(u-3)}$). Hence the integral diverges.
