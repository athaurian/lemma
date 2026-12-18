---
id: calc1-notes-varberg-calculus-c0378-q122
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 64
question_label: '64'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q122.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0378-q120
references:
  - kind: problem
    label: Problem 61
    id: calc1-notes-varberg-calculus-c0378-q119

---

## Problem

Use Problem 61 to derive $\int \cos^6 3x\,dx = \frac{1}{18}\sin 3x\cos^5 3x + \frac{5}{72}\sin 3x\cos^3 3x + \frac{5}{48}\sin 3x\cos 3x + \frac{5}{16}x + C$

## Hint

Apply the reduction formula in Problem 61 three times.

## Solution

From Problem 61 with $\alpha = 6$, $\beta = 3$: $\int\cos^6 3x\,dx = \frac{\cos^5 3x\sin 3x}{18} + \frac{5}{6}\int\cos^4 3x\,dx$. Repeating for $\alpha = 4$ and $\alpha = 2$ gives $\frac{\cos^5 3x\sin 3x}{18} + \frac{5}{6}\left(\frac{\cos^3 3x\sin 3x}{12} + \frac{3}{4}\left(\frac{\cos 3x\sin 3x}{6} + \frac{1}{2}x\right)\right)$, which simplifies to the stated result.
