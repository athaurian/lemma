---
id: calc1-notes-varberg-calculus-c0431-q041
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 41
question_label: 'Problem Set 8.1 #41'
points: null
language: en
topics:
- limits-and-continuity
- derivative-applications
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q041.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 435)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q040
- calc1-notes-varberg-calculus-c0431-q039
- calc1-notes-varberg-calculus-c0431-q038
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Plot the numerator $f(x)$ and the denominator $g(x)$ in the same graph window for each of these domains: $-1\le x\le 1$, $-0.1\le x\le 0.1$, and $-0.01\le x\le 0.01$. From the plot, estimate the values of $f'(x)$ and $g'(x)$ and use these to approximate the given limit.

$$\lim_{x\to 0}\frac{e^x - 1}{e^{-x} - 1}$$

## Hint

Near 0, $e^x-1\approx x$ and $e^{-x}-1\approx -x$.

## Solution

With $f(x)=e^x-1$ and $g(x)=e^{-x}-1$, $f'(0)=1$ and $g'(0)=-1$, so

$$\lim_{x\to 0}\frac{e^x-1}{e^{-x}-1}=\boxed{-1}.$$

A plot shows the numerator and denominator nearly opposite near 0.
