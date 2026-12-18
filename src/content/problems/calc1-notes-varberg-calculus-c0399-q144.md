---
id: calc1-notes-varberg-calculus-c0399-q144
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 59
question_label: '59'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q143
---

## Problem

Over what subintervals of $[0,2]$ is the Fresnel function $C(x)$ increasing? Concave up?

## Hint

$C^{\prime}(x) = \cos\frac{\pi x^2}{2}$ and $C^{\prime\prime}(x) = -\pi x\sin\frac{\pi x^2}{2}$.

## Solution

$C^{\prime}(x) = \cos\frac{\pi x^2}{2} > 0$ on $\boxed{(0,1)\cup(\sqrt3,2)}$, so $C$ is increasing there and decreasing on $(1,\sqrt3)$. $C^{\prime\prime}(x) = -\pi x\sin\frac{\pi x^2}{2} > 0$ when $\sin\frac{\pi x^2}{2}<0$, i.e. $\boxed{x\in(\sqrt2,2)}$: $C$ is concave up there.
