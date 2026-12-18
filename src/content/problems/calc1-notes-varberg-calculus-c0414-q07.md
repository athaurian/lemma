---
id: calc1-notes-varberg-calculus-c0414-q07
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 3
question_label: Problem 3
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
proposed_topics:
- differential-equations
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 816, answers to odd-numbered problems)
has_diagram: true
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q05
- calc1-notes-varberg-calculus-c0414-q08
- calc1-notes-varberg-calculus-c0414-q06
---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

$$y(0) = 16$$

![Slope field for y' = -y/2 on 0 <= x <= 3 and 0 <= y <= 20](/diagrams/calc1-notes-varberg-calculus-c0414-q07-fig1.svg)

## Hint

All segments at height $y$ have the same slope, about $-y/2$. The field points downward everywhere above the $x$-axis.

## Solution

The field depends only on $y$, and the slope at height $y$ is about $-y/2$, so
$$y' = -\frac{y}{2}.$$
Separating variables gives $y = Ke^{-x/2}$. With $y(0)=16$, $K=16$,
$$y(x) = 16e^{-x/2}.$$
As $x\to\infty$, $y\to \boxed{0}$. At $x=2$,
$$y(2) = \boxed{16e^{-1}} \approx 5.89.$$
The slope field gives approximately $6$.

## Rubric Notes

Official answer key: $\lim_{t\to\infty} y(t) = 0$ and $y(2) \approx 6$.
