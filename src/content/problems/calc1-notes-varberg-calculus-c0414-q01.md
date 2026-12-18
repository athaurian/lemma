---
id: calc1-notes-varberg-calculus-c0414-q01
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0414-7-6
question_number: 51
question_label: Problem 51
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 816, answers to odd-numbered problems)
has_diagram: true
duplicate_of: calc1-notes-varberg-calculus-c0414-q03
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q03
- calc1-notes-varberg-calculus-c0414-q04
- calc1-notes-varberg-calculus-c0414-q02
---

## Problem

The graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the line y=cx and the curve y=8-x, with the triangle between them and the y-axis shaded](/diagrams/calc1-notes-varberg-calculus-c0414-q01-fig1.svg)

Here $f(x) = 8-x$ and the line is $y = cx$.

## Hint

The shaded lamina is the triangle with vertices $(0,0)$, $(0,8)$ and the intersection of $y = 8-x$ with $y = cx$. For a triangle, the centroid is the average of its vertices.

## Solution

The two lines meet where $8-x = cx$, that is at
$$x = \frac{8}{c+1}, \qquad y = \frac{8c}{c+1}.$$
The shaded triangle has vertices $(0,0)$, $(0,8)$ and $\left(\frac{8}{c+1},\frac{8c}{c+1}\right)$, so its $x$-centroid is the average of the vertex $x$-coordinates,
$$\bar x = \frac{1}{3}\left(0+0+\frac{8}{c+1}\right) = \frac{8}{3(c+1)}.$$
Setting $\bar x = 2$ gives $8 = 6(c+1)$, so $c = \boxed{\frac{1}{3}}$.

## Rubric Notes

Official answer key: $x = \frac{8}{3(c+1)}$, $c = \frac{1}{3}$.
