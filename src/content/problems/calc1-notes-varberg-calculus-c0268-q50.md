---
id: calc1-notes-varberg-calculus-c0268-q50
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 50
question_label: '50'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q50.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
duplicate_of: calc1-notes-varberg-calculus-c0268-q51
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q51
- calc1-notes-varberg-calculus-c0268-q49
- calc1-notes-varberg-calculus-c0268-q52
---

## Problem

Sketch the graph of the given function over the interval $[a,b]$, then divide $[a,b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = 3x-1,\quad a = 1,\ b = 3,\ n = 4$$

## Hint

The function is increasing, so the circumscribed polygon uses right endpoints.

## Solution

Here $\Delta x = \frac{3-1}{4} = \frac12$ and the right endpoints are $\frac32, 2, \frac52, 3$. Since $f$ is increasing, the circumscribed heights are $f\left(\frac32\right) = \frac72$, $f(2) = 5$, $f\left(\frac52\right) = \frac{13}{2}$, $f(3) = 8$. The area is

$$A = \frac12\left(\frac72+5+\frac{13}{2}+8\right) = \frac12\cdot 23 = \boxed{\frac{23}{2}}.$$
