---
id: calc1-notes-varberg-calculus-c0414-q52
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 42
question_label: Sample Test Problem 42
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q52.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0431-q248
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q248
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q239
- calc1-notes-varberg-calculus-c0431-q145
- calc1-notes-varberg-calculus-c0431-q142
- calc1-notes-varberg-calculus-c0431-q141
- calc1-notes-varberg-calculus-c0431-q136
---

## Problem

$$\int \frac{dx}{(16+x^2)^{3/2}}$$

## Hint

Substitute $x = 4\tan\theta$.

## Solution

Let $x = 4\tan\theta$, so $dx = 4\sec^2\theta\,d\theta$ and $(16+x^2)^{3/2} = (16\sec^2\theta)^{3/2} = 64\sec^3\theta$. Then
$$\int \frac{dx}{(16+x^2)^{3/2}} = \int \frac{4\sec^2\theta}{64\sec^3\theta}\,d\theta = \frac{1}{16}\int \cos\theta\,d\theta = \frac{1}{16}\sin\theta + C.$$
Since $\sin\theta = \frac{x}{\sqrt{16+x^2}}$,
$$\int \frac{dx}{(16+x^2)^{3/2}} = \boxed{\frac{x}{16\sqrt{16+x^2}} + C}.$$
