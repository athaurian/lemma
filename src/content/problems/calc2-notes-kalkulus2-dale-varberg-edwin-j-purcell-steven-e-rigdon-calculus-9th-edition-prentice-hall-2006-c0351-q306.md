---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q306
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 373 / book p. 364)
has_diagram: false
---

## Problem

In Problems 5 and 6, a slope field is given for a differential equation of the form $y' = f(x,y)$. In both cases, every solution has the same oblique asymptote (see Section 3.5). Sketch the solution that satisfies the given initial condition, and find the equation of the oblique asymptote.

6. $y(0) = 8$

Figure description: The slope field has segments aligned with the line $y = \frac{x}{2}+3$ along it, flattens along a parallel line just above it, and every solution bends toward $y = \frac{x}{2}+3$.

## Hint

The slope depends linearly on $x$ and $y$ with coefficient $-1$ on $y$ and $\frac{1}{2}$ on $x$. Read the intercept from the field, then solve $y'+y = \frac{x}{2}+k$.

## Solution

Along the line $y = \frac{x}{2}+3$ the segments are parallel to that line, so $f\left(x,\frac{x}{2}+3\right) = \frac{1}{2}$, and half a unit above it the segments are flat, so $f\left(x,\frac{x}{2}+\frac{7}{2}\right) = 0$. With $f$ linear in $x$ and $y$, both readings give
$$y' = \frac{x}{2}-y+\frac{7}{2}.$$
This is linear, $y'+y = \frac{x}{2}+\frac{7}{2}$. With integrating factor $e^x$,
$$\left(ye^x\right)' = \left(\frac{x}{2}+\frac{7}{2}\right)e^x,$$
and since $\frac{d}{dx}\left[\left(\frac{x}{2}+3\right)e^x\right] = \left(\frac{x}{2}+\frac{7}{2}\right)e^x$,
$$ye^x = \left(\frac{x}{2}+3\right)e^x + C, \qquad y = \frac{x}{2}+3 + Ce^{-x}.$$
The initial condition $y(0) = 8$ gives $3 + C = 8$, so $C = 5$ and
$$y(x) = \frac{x}{2}+3+5e^{-x}.$$
Since $5e^{-x} \to 0$, the oblique asymptote is
$$\boxed{y = \frac{x}{2}+3}.$$
The sketch starts at $(0,8)$ and bends down toward the asymptote without crossing it.
