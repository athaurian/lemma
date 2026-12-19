---
id: calc1-notes-varberg-calculus-c0378-q150
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 15
question_label: '15'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q150.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \sin^4\frac{w}{2}\cos^2\frac{w}{2}\,dw$

## Hint

Use half-angle identities to reduce to odd powers of $\sin w$.

## Solution

With $\sin^2\frac{w}{2} = \frac{1-\cos w}{2}$ and $\cos^2\frac{w}{2} = \frac{1+\cos w}{2}$, the integrand is $\frac{(1-\cos w)\sin^2 w}{8}$. Then $\frac{1}{8}\int\sin^2 w\,dw - \frac{1}{8}\int\cos w\sin^2 w\,dw = \boxed{\frac{w}{16} - \frac{\sin 2w}{32} - \frac{\sin^3 w}{24} + C}$.
