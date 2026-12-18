---
id: calc1-notes-varberg-calculus-c0268-q184
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 15
question_label: '15'
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: rubric-verified
rubric_typo_suspected: true
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q185
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int\sqrt{3x+2}\,dx$$

## Hint

Let $u = 3x+2$, so $du = 3\,dx$.

## Solution

With $u = 3x+2$ and $dx = \frac{du}{3}$,

$$\int u^{1/2}\cdot\frac{du}{3} = \frac13\cdot\frac23 u^{3/2}+C = \boxed{\frac29(3x+2)^{3/2}+C}.$$

## Rubric Notes

Official answer key: $\frac92(3x+2)^{3/2}+C$.

[Verification Note: The key prints $\frac{9(3x+2)^{3/2}}{2}+C$, but differentiating gives $\frac{27}{4}\sqrt{3x+2}$, not $\sqrt{3x+2}$. The correct antiderivative is $\frac{2}{9}(3x+2)^{3/2}+C$.]
