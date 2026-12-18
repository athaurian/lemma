---
id: calc1-notes-varberg-calculus-c0399-q027
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 27
question_label: '27'
points: null
language: en
topics:
- integration-techniques
- integral-applications
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q027.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0378-q167
---

## Problem

The region bounded by $y=1/(x^2+2x+5)$, $y=0$, $x=0$, and $x=1$, is revolved about the $x$-axis. Find the volume of the resulting solid.

## Hint

Use disks: $V = \pi\int_0^1 \frac{dx}{(x^2+2x+5)^2}$ and substitute $u=(x+1)/2$.

## Solution

$V = \pi\int_0^1 \frac{dx}{((x+1)^2+4)^2}$. With $u = (x+1)/2$, $dx = 2\,du$ and the limits are $1/2$ to $1$: $V = \frac{\pi}{8}\int_{1/2}^{1}\frac{du}{(u^2+1)^2} = \frac{\pi}{8}\left[\frac{u}{2(u^2+1)}+\frac{1}{2}\arctan u\right]_{1/2}^{1} = \boxed{\frac{\pi}{8}\left[\frac{1}{20}+\frac{\pi}{8}-\frac{1}{2}\arctan\frac{1}{2}\right]}$.
