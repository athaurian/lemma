---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q305
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.7'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps67
question_number: 5
question_label: '5'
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

5. $y(0) = 6$

Figure description: The slope field has segments aligned with the line $y = x$ along it, flattens along a parallel line just above it, and every solution bends toward $y = x$.

## Hint

The slope depends linearly on $x$ and $y$, so read $y' = x-y+k$ off the field. Then solve the linear equation $y'+y = x+k$.

## Solution

Along the line $y = x$ the segments are parallel to that line, so $f(x,x) = 1$, and one unit above it the segments are flat, so $f(x,x+1) = 0$. With $f$ linear in $x$ and $y$, both readings give
$$y' = x-y+1.$$
This is linear, $y'+y = x+1$. With integrating factor $e^x$,
$$\left(ye^x\right)' = (x+1)e^x,$$
and since $\frac{d}{dx}\left(xe^x\right) = (x+1)e^x$,
$$ye^x = xe^x + C, \qquad y = x + Ce^{-x}.$$
The initial condition $y(0) = 6$ gives $C = 6$, so
$$y(x) = x + 6e^{-x}.$$
Since $6e^{-x} \to 0$, the solution approaches the line $y = x$, and the oblique asymptote is
$$\boxed{y = x}.$$
The sketch starts at $(0,6)$ and bends down toward $y = x$ without crossing it.
