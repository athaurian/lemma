---
id: calc1-notes-varberg-calculus-c0399-q143
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 58
question_label: '58'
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
duplicate_of: calc1-notes-varberg-calculus-c0399-q144
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q144
---

## Problem

Over what subintervals of $[0,2]$ is the Fresnel function $S(x)$ increasing? Concave up?

## Hint

$S^{\prime}(x) = \sin\frac{\pi x^2}{2}$ and $S^{\prime\prime}(x) = \pi x\cos\frac{\pi x^2}{2}$.

## Solution

$S^{\prime}(x) = \sin\frac{\pi x^2}{2} > 0$ for $0<x<\sqrt2$ (and $x\in[0,2]$), so $S$ is increasing on $\boxed{(0,\sqrt2)}$ and decreasing on $(\sqrt2,2)$. $S^{\prime\prime}(x) = \pi x\cos\frac{\pi x^2}{2} > 0$ when $\frac{\pi x^2}{2}\in(0,\frac{\pi}{2})$ or $(3\pi/2\text{ mod }2\pi)$, i.e. on $\boxed{(0,1)}$ and $\boxed{(\sqrt3,2)}$: $S$ is concave up there.
