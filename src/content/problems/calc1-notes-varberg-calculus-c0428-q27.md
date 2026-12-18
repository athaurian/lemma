---
id: calc1-notes-varberg-calculus-c0428-q27
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 17
question_label: Review & Preview Problem 17
points: null
language: en
topics:
- limits-and-continuity
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q27.py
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
- calc1-notes-varberg-calculus-c0428-q26
- calc1-notes-varberg-calculus-c0428-q25
---

## Problem

Plot $f(x) = x^3e^{-x}$ on the domain $0 \le x \le 10$ and make a conjecture about $\lim_{x\to\infty} f(x)$.

## Hint

Find the maximum on the window, then apply l'Hôpital's Rule three times to $x^3/e^x$.

## Solution

Here $f'(x) = (3x^2-x^3)e^{-x} = x^2(3-x)e^{-x}$, so the maximum on the window is at $x=3$, with $f(3)=27/e^3\approx 1.344$. The graph then decays toward the axis, suggesting
$$\lim_{x\to\infty} x^3e^{-x} = \boxed{0}.$$
Applying l'Hôpital's Rule three times to $x^3/e^x$ gives $6/e^x \to 0$.
