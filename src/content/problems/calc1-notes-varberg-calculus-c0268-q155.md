---
id: calc1-notes-varberg-calculus-c0268-q155
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 50
question_label: '50'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q155.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)
duplicate_of: calc1-notes-varberg-calculus-c0268-q154
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q154
---

## Problem

Find the limit.

$$\lim_{x\to 1}\frac{1}{x-1}\int_1^x\frac{1+t}{2+t}\,dt$$

## Hint

Apply l'Hopital's rule, differentiating the integral with the First Fundamental Theorem.

## Solution

Both numerator and denominator tend to $0$ at $x = 1$. Applying l'Hopital's rule,

$$\lim_{x\to 1}\frac{\int_1^x\frac{1+t}{2+t}\,dt}{x-1} = \lim_{x\to 1}\frac{\frac{1+x}{2+x}}{1} = \boxed{\frac23}.$$
