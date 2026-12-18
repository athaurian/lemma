---
id: calc1-notes-varberg-calculus-c0431-q146
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 146
question_label: 'Problem Set 8.4 #12'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 3
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q146.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q150
- calc1-notes-varberg-calculus-c0431-q147
- calc1-notes-varberg-calculus-c0431-q144
duplicate_of: calc1-notes-varberg-calculus-c0431-q150
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_2^5 \frac{x\,dx}{(16-2x^2)^{2/3}}$$

## Hint

The integrand is infinite where $16-2x^2=0$, i.e. at $x=2\sqrt2\approx 2.83$, inside $[2,5]$. Split there and use $u=16-2x^2$.

## Solution

With $u=16-2x^2$, $du=-4x\,dx$, an antiderivative is $-\dfrac34u^{1/3}$. The integrand is infinite at $x=2\sqrt2$, so split:

$$\int_2^{2\sqrt2}=-\frac34\left[0-8^{1/3}\right]=\frac32,$$

$$\int_{2\sqrt2}^{5}=-\frac34\left[(-34)^{1/3}-0\right]=\frac34\,34^{1/3}.$$

Both parts converge, hence

$$\int_2^5\frac{x\,dx}{(16-2x^2)^{2/3}}=\boxed{\frac32+\frac34\sqrt[3]{34}}.$$
