---
id: calc1-notes-varberg-calculus-c0431-q176
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 176
question_label: 'Problem Set 8.4 #42'
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q176.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q175
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Find the area of the region between the curves $y=1/x$ and $y=1/(x^3+x)$ for $0<x\le1$.

## Hint

Both curves blow up at 0, but their difference is $\dfrac{1}{x}-\dfrac{1}{x(x^2+1)}=\dfrac{x}{x^2+1}$, which is bounded.

## Solution

For $0<x\le1$, $\dfrac1{x^3+x}\ge \dfrac1x$? In fact $x^3+x\ge x$ only when $x^2\ge0$, i.e. always, so $\dfrac{1}{x^3+x}\le\dfrac1x$; the height is

$$\frac1x-\frac{1}{x^3+x}=\frac{x^2}{x(x^2+1)}=\frac{x}{x^2+1}.$$

Hence

$$\text{area}=\int_0^1\frac{x\,dx}{x^2+1}=\left[\frac12\ln(x^2+1)\right]_0^1=\boxed{\frac{\ln 2}{2}}.$$
