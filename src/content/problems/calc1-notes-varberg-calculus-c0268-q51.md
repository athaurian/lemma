---
id: calc1-notes-varberg-calculus-c0268-q51
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 51
question_label: '51'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q49
- calc1-notes-varberg-calculus-c0268-q52
- calc1-notes-varberg-calculus-c0268-q50
---

## Problem

Sketch the graph of the given function over the interval $[a,b]$, then divide $[a,b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = x^2-1,\quad a = 2,\ b = 3,\ n = 6$$

## Hint

The function is increasing on $[2,3]$, so the circumscribed polygon uses right endpoints.

## Solution

Here $\Delta x = \frac16$ and the right endpoints are $2+\frac{i}{6}$ for $i = 1,\dots,6$. Since $x^2-1$ is increasing on $[2,3]$,

$$A = \frac16\sum_{i=1}^{6}\left[\left(2+\frac{i}{6}\right)^2-1\right] = \frac16\sum_{i=1}^{6}\left(3+\frac{2i}{3}+\frac{i^2}{36}\right).$$

Using $\sum i = 21$ and $\sum i^2 = 91$,

$$A = \frac16\left(18+\frac{2}{3}\cdot 21+\frac{91}{36}\right) = \frac16\left(18+14+\frac{91}{36}\right) = \frac16\cdot\frac{1243}{36} = \boxed{\frac{1243}{216}}.$$

## Rubric Notes

Official answer key: $A = \frac{1243}{216}$.
