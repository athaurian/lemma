---
id: calc1-notes-varberg-calculus-c0268-q154
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 49
question_label: '49'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q155
---

## Problem

Find the limit.

$$\lim_{x\to 0}\frac1x\int_0^x\frac{1+t}{2+t}\,dt$$

## Hint

The limit is the value at $x = 0$ of the continuous integrand (l'Hopital plus the First Fundamental Theorem also works).

## Solution

Both the numerator and $x$ tend to $0$. By l'Hopital's rule and the First Fundamental Theorem of Calculus,

$$\lim_{x\to 0}\frac{\int_0^x\frac{1+t}{2+t}\,dt}{x} = \lim_{x\to 0}\frac{\frac{1+x}{2+x}}{1} = \boxed{\frac12}.$$

## Rubric Notes

Official answer key: $\frac12$.
