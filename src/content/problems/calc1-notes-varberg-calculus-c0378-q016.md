---
id: calc1-notes-varberg-calculus-c0378-q016
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 16
question_label: '16'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q016.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
audit_notes:
- Recovered on 2026-12-15 from a render of PDF p. 382. Problem 16 prints the limits 0 and 3/4. The earlier transcription dropped the 3/4 superscript into problem 14.
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{3/4} \frac{\sin\sqrt{1-x}}{\sqrt{1-x}}\,dx$

## Hint

Substitute $u = \sqrt{1-x}$.

## Solution

Let $u = \sqrt{1-x}$, so $du = -\frac{dx}{2\sqrt{1-x}}$. Then $\int\frac{\sin\sqrt{1-x}}{\sqrt{1-x}}\,dx = -2\int\sin u\,du = 2\cos\sqrt{1-x} + C$. Evaluate at the limits to get $2\cos\sqrt{1-\frac{3}{4}} - 2\cos\sqrt{1-0} = 2\cos\frac{1}{2} - 2\cos 1 = \boxed{2\cos\frac{1}{2} - 2\cos 1}$.
