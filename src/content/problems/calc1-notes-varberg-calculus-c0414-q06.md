---
id: calc1-notes-varberg-calculus-c0414-q06
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 2
question_label: Problem 2
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q06.py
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
- calc1-notes-varberg-calculus-c0414-q08
---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

$$y(0) = 6$$

![Slope field for y' = y/2 on 0 <= x <= 3 and 0 <= y <= 20](/diagrams/calc1-notes-varberg-calculus-c0414-q06-fig1.svg)

## Hint

All segments at height $y$ have the same slope, and near $y=10$ the slope is about $5$, so $f(y) = y/2$.

## Solution

The field depends only on $y$, and the slope at height $y$ is about $y/2$. So
$$y' = \frac{y}{2}.$$
Separating variables, $dy/y = dx/2$, gives $y = Ke^{x/2}$. With $y(0)=6$, $K=6$,
$$y(x) = 6e^{x/2}.$$
As $x\to\infty$, $y\to\boxed{\infty}$. At $x=2$,
$$y(2) = \boxed{6e} \approx 16.31.$$
