---
id: calc1-notes-varberg-calculus-c0414-q08
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 4
question_label: Problem 4
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q08.py
proposed_topics:
- differential-equations
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: true
duplicate_of: calc1-notes-varberg-calculus-c0414-q07
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q07
- calc1-notes-varberg-calculus-c0414-q05
- calc1-notes-varberg-calculus-c0414-q06
---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

$$y(1) = 3$$

![Slope field for y' = xy on 1 <= x <= 7 (stretched axis) and 0 <= y <= 20](/diagrams/calc1-notes-varberg-calculus-c0414-q08-fig1.svg)

## Hint

Here the slope depends on both coordinates. Along each vertical line the slope is proportional to $y$, and along each horizontal line it is proportional to $x$, which points to $f(x,y) = xy$.

## Solution

Reading the field, the slope increases in proportion to $x$ at fixed $y$ and in proportion to $y$ at fixed $x$, with slope $1$ at $(1,1)$. So
$$y' = xy.$$
Separating variables, $dy/y = x\,dx$, so $\ln|y| = x^2/2 + C$, that is $y = Ke^{x^2/2}$. With $y(1)=3$, $K = 3e^{-1/2}$,
$$y(x) = 3e^{(x^2-1)/2}.$$
As $x\to\infty$, $y\to\boxed{\infty}$. At $x=2$,
$$y(2) = \boxed{3e^{3/2}} \approx 13.45.$$
