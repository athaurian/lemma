---
id: calc1-notes-varberg-calculus-c0399-q016
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 16
question_label: '16'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q016.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^{\pi} \frac{\pi x-1}{\sqrt{x^2+\pi^2}}\,dx$

## Hint

Split into $\pi\int\frac{x\,dx}{\sqrt{x^2+\pi^2}}-\int\frac{dx}{\sqrt{x^2+\pi^2}}$.

## Solution

$\pi\sqrt{x^2+\pi^2}-\ln\left|x+\sqrt{x^2+\pi^2}\right|$ evaluated from $0$ to $\pi$ gives $\pi(\pi\sqrt{2}-\pi)-(\ln(\pi(1+\sqrt{2}))-\ln\pi) = \boxed{\pi^2(\sqrt{2}-1)-\ln(1+\sqrt{2})}$.
