---
id: calc1-notes-varberg-calculus-c0428-q26
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 16
question_label: Review & Preview Problem 16
points: null
language: en
topics:
- limits-and-continuity
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q26.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for Problems 15-18; it is repeated in each statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the limit was checked with SymPy.
duplicate_of: calc1-notes-varberg-calculus-c0428-q28
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q28
- calc1-notes-varberg-calculus-c0428-q27
- calc1-notes-varberg-calculus-c0428-q25
---

## Problem

Plot $f(x) = x^2e^{-x}$ on the domain $0 \le x \le 10$ and make a conjecture about $\lim_{x\to\infty} f(x)$.

## Hint

Find the maximum on the window, then apply l'Hôpital's Rule twice to $x^2/e^x$.

## Solution

Since $f'(x) = (2x-x^2)e^{-x} = x(2-x)e^{-x}$, the maximum on the window is at $x=2$, where $f(2)=4/e^2\approx 0.541$. After that the graph decays toward the axis, suggesting
$$\lim_{x\to\infty} x^2e^{-x} = 0.$$
Indeed, applying l'Hôpital's Rule twice,
$$\lim_{x\to\infty}\frac{x^2}{e^x} = \lim_{x\to\infty}\frac{2x}{e^x} = \lim_{x\to\infty}\frac{2}{e^x} = \boxed{0}.$$
