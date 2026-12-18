---
id: calc1-notes-varberg-calculus-c0431-q040
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 40
question_label: 'Problem Set 8.1 #40'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q040.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q041
- calc1-notes-varberg-calculus-c0431-q039
- calc1-notes-varberg-calculus-c0431-q038
duplicate_of: calc1-notes-varberg-calculus-c0431-q041
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{x}{e^{2x} - 1}$$

## Hint

Near 0, $e^{2x}-1\approx 2x$.

## Solution

With $f(x)=x$ and $g(x)=e^{2x}-1$, $f'(0)=1$ and $g'(0)=2$, so

$$\lim_{x\to 0}\frac{x}{e^{2x}-1}=\boxed{\frac{1}{2}}.$$

A plot shows the denominator staying close to twice the numerator near 0.
