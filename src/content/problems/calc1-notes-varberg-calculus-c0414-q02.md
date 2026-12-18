---
id: calc1-notes-varberg-calculus-c0414-q02
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0414-7-6
question_number: 52
question_label: Problem 52
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q02.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: true
duplicate_of: calc1-notes-varberg-calculus-c0414-q03
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q03
- calc1-notes-varberg-calculus-c0414-q01
- calc1-notes-varberg-calculus-c0414-q04
---

## Problem

The graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the line y=c and the curve y=x, with the triangle between them and the y-axis shaded](/diagrams/calc1-notes-varberg-calculus-c0414-q02-fig1.svg)

Here $f(x) = x$ and the line is $y = c$.

## Hint

The shaded lamina is the triangle with vertices $(0,0)$, $(0,c)$ and $(c,c)$. The centroid of a triangle is the average of its vertices.

## Solution

The line $y = c$ meets $y = x$ at $(c,c)$. The shaded triangle has vertices $(0,0)$, $(0,c)$ and $(c,c)$, so
$$\bar x = \frac{1}{3}(0+0+c) = \frac{c}{3}.$$
Setting $\bar x = 2$ gives $c = \boxed{6}$.

The same result follows from the centroid formulas,
$$A = \int_0^c (c-x)\,dx = \frac{c^2}{2}, \qquad M_y = \int_0^c x(c-x)\,dx = \frac{c^3}{6}, \qquad \bar x = \frac{M_y}{A} = \frac{c}{3}.$$
