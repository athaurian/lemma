---
id: calc1-notes-varberg-calculus-c0378-q015
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 15
question_label: '15'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q015.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
audit_notes:
- Recovered on 2026-12-15 from a render of PDF p. 382. Problem 15 prints the limits 0 and pi/4. The earlier transcription dropped the pi/4 superscript into problem 13.
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi/4} \frac{\cos x}{1+\sin^2 x}\,dx$

## Hint

Substitute $u = \sin x$ and use the arctangent form.

## Solution

Let $u = \sin x$, so $du = \cos x\,dx$. Then $\int\frac{\cos x}{1+\sin^2 x}\,dx = \int\frac{du}{1+u^2} = \arctan(\sin x) + C$. Evaluate at the limits to get $\arctan(\sin(\pi/4)) - \arctan(\sin 0) = \arctan(\frac{\sqrt{2}}{2}) - \arctan(0) = \boxed{\arctan\frac{\sqrt{2}}{2}}$.
