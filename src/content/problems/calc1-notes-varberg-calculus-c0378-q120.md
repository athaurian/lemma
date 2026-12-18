---
id: calc1-notes-varberg-calculus-c0378-q120
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 62
question_label: '62'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q120.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0378-q122
also_appeared_in:
- calc1-notes-varberg-calculus-c0378-q122
references:
  - kind: problem
    label: Problem 55
    id: calc1-notes-varberg-calculus-c0378-q113

---

## Problem

Use Problem 55 to derive $\int x^4e^{3x}\,dx = \frac{1}{3}x^4e^{3x} - \frac{4}{9}x^3e^{3x} + \frac{4}{9}x^2e^{3x} - \frac{8}{27}xe^{3x} + \frac{8}{81}e^{3x} + C$

## Hint

Apply the reduction formula in Problem 55 four times.

## Solution

Applying $\int x^{\alpha}e^{3x}dx = \frac{x^{\alpha}e^{3x}}{3} - \frac{\alpha}{3}\int x^{\alpha-1}e^{3x}dx$ repeatedly for $\alpha = 4,3,2,1$ and using $\int e^{3x}dx = \frac{e^{3x}}{3}$ gives $\boxed{\frac{x^4e^{3x}}{3} - \frac{4}{9}x^3e^{3x} + \frac{4}{9}x^2e^{3x} - \frac{8}{27}xe^{3x} + \frac{8}{81}e^{3x} + C}$.
