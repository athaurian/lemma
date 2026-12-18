---
id: calc1-notes-varberg-calculus-c0414-q03
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0414-7-6
question_number: 53
question_label: Problem 53
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 816, answers to odd-numbered problems)
has_diagram: true
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q01
- calc1-notes-varberg-calculus-c0414-q04
- calc1-notes-varberg-calculus-c0414-q02
---

## Problem

The graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the curve y=6e^{-x/3} with the vertical line x=c, the region under the curve from 0 to c shaded](/diagrams/calc1-notes-varberg-calculus-c0414-q03-fig1.svg)

Here $f(x) = 6e^{-x/3}$ and the line is $x = c$.

## Hint

Compute $\bar x = M_y/A$ for the region $0\le x\le c$, $0\le y\le 6e^{-x/3}$, then solve $\bar x = 2$.

## Solution

The area is
$$A = \int_0^c 6e^{-x/3}\,dx = 18\left(1-e^{-c/3}\right).$$
The moment about the $y$-axis is
$$M_y = \int_0^c x\cdot 6e^{-x/3}\,dx.$$
Integrating by parts with $u = x$, $dv = 6e^{-x/3}dx$,
$$M_y = \left[-18xe^{-x/3} - 54e^{-x/3}\right]_0^c = 54 - 18(c+3)e^{-c/3}.$$
So
$$\bar x = \frac{M_y}{A} = \frac{54-18(c+3)e^{-c/3}}{18(1-e^{-c/3})} = 3 - \frac{c\,e^{-c/3}}{1-e^{-c/3}}.$$
Setting $\bar x = 2$,
$$1 = \frac{c\,e^{-c/3}}{1-e^{-c/3}} \quad\Longrightarrow\quad e^{-c/3} = \frac{1}{c+1} \quad\Longrightarrow\quad (c+1)e^{-c/3} = 1.$$
Solving numerically, $c \approx \boxed{5.7114}$.

## Rubric Notes

Official answer key: $x = \frac{cu}{u+18}+3$ where $u = -18e^{-c/3}$, and $c \approx 5.7114$.
