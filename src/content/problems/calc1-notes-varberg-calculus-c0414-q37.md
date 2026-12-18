---
id: calc1-notes-varberg-calculus-c0414-q37
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 27
question_label: Sample Test Problem 27
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q39
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q39
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q26
---

## Problem

$$\int \tan^3 2x\sec 2x\,dx$$

## Hint

Write $\tan^3 2x\sec 2x = (\sec^2 2x - 1)\sec 2x\tan 2x$ and substitute $u = \sec 2x$.

## Solution

Since $\tan^2 2x = \sec^2 2x - 1$,
$$\tan^3 2x\sec 2x = (\sec^2 2x - 1)\sec 2x\tan 2x.$$
Let $u = \sec 2x$, so $du = 2\sec 2x\tan 2x\,dx$,
$$\int \tan^3 2x\sec 2x\,dx = \frac{1}{2}\int (u^2-1)\,du = \frac{u^3}{6} - \frac{u}{2} + C = \boxed{\frac{1}{6}\sec^3 2x - \frac{1}{2}\sec 2x + C}.$$

## Rubric Notes

Official answer key: $\frac{1}{6}\sec^3(2x) - \frac{1}{2}\sec(2x) + C$.
