---
id: calc1-notes-varberg-calculus-c0414-q04
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0414-7-6
question_number: 54
question_label: Problem 54
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q04.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: true
audit_notes:
- The printed label reads y = c sin(pi x / 2c). The shaded lamina is read as the region between y = x and the curve on 0 <= x <= c, where the two graphs meet.
duplicate_of: calc1-notes-varberg-calculus-c0414-q03
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q03
- calc1-notes-varberg-calculus-c0414-q01
- calc1-notes-varberg-calculus-c0414-q02
---

## Problem

The graph of $y = f(x)$ is given along with the graph of a line. Find $c$ so that the $x$ component of the center of mass of the shaded homogeneous lamina is equal to 2.

![Graph of the line y=x and the curve y=c sin(pi x/2c), with the region between them shaded](/diagrams/calc1-notes-varberg-calculus-c0414-q04-fig1.svg)

Here $f(x) = c\sin\frac{\pi x}{2c}$ and the line is $y = x$.

## Hint

The curve and the line meet at $x = c$, since $\sin\frac{\pi}{2} = 1$. Compute $\bar x = M_y/A$ on $0\le x\le c$ and solve $\bar x = 2$.

## Solution

On $0\le x\le c$ the curve lies above the line, and they meet at $(0,0)$ and $(c,c)$. The area is
$$A = \int_0^c \left(c\sin\frac{\pi x}{2c} - x\right)dx = \frac{2c^2}{\pi} - \frac{c^2}{2} = c^2\left(\frac{2}{\pi}-\frac{1}{2}\right).$$
The moment about the $y$-axis is
$$M_y = \int_0^c x\left(c\sin\frac{\pi x}{2c} - x\right)dx.$$
With $k = \frac{\pi}{2c}$, $\int_0^c x\sin(kx)\,dx = \frac{1}{k^2} = \frac{4c^2}{\pi^2}$, so
$$M_y = c\cdot\frac{4c^2}{\pi^2} - \frac{c^3}{3} = c^3\left(\frac{4}{\pi^2}-\frac{1}{3}\right).$$
So
$$\bar x = \frac{M_y}{A} = c\,\frac{\frac{4}{\pi^2}-\frac{1}{3}}{\frac{2}{\pi}-\frac{1}{2}}.$$
Setting $\bar x = 2$,
$$c = \frac{2\left(\frac{2}{\pi}-\frac{1}{2}\right)}{\frac{4}{\pi^2}-\frac{1}{3}} = \frac{3\pi(4-\pi)}{12-\pi^2} \approx \boxed{3.798}.$$
