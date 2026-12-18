---
id: calc1-notes-varberg-calculus-c0431-q038
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 38
question_label: 'Problem Set 8.1 #38'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q038.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q041
- calc1-notes-varberg-calculus-c0431-q040
- calc1-notes-varberg-calculus-c0431-q039
duplicate_of: calc1-notes-varberg-calculus-c0431-q041
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{3x - \sin x}{x}$$

## Hint

Near 0 the numerator behaves like $2x$ and the denominator like $x$.

## Solution

With $f(x)=3x-\sin x$ and $g(x)=x$, we have $f'(0)=3-\cos 0=2$ and $g'(0)=1$, so the limit is $2/1=2$:

$$\lim_{x\to 0}\frac{3x-\sin x}{x}=\boxed{2}.$$

A plot on any of the three windows confirms that the ratio approaches 2 (the numerator is about twice the denominator near 0).
