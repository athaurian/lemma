---
id: calc1-notes-varberg-calculus-c0428-q25
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 15
question_label: Review & Preview Problem 15
points: null
language: en
topics:
- limits-and-continuity
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q25.py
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
- calc1-notes-varberg-calculus-c0428-q26
---

## Problem

Plot $f(x) = xe^{-x}$ on the domain $0 \le x \le 10$ and make a conjecture about $\lim_{x\to\infty} f(x)$.

## Hint

Locate the maximum on the plotted window, then compare the growth of $x$ with the growth of $e^x$.

## Solution

On $[0,10]$, $f$ starts at $f(0)=0$, rises to a maximum at $x=1$ with $f(1)=1/e\approx 0.368$ (since $f'(x)=(1-x)e^{-x}$), and then falls: $f(10)=10e^{-10}\approx 4.5\times10^{-4}$. The graph flattens against the $x$-axis, which suggests
$$\lim_{x\to\infty} xe^{-x} = \boxed{0}.$$
This is confirmed by l'Hôpital's Rule:
$$\lim_{x\to\infty}\frac{x}{e^x} = \lim_{x\to\infty}\frac{1}{e^x} = 0.$$
