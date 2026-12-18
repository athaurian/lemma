---
id: calc1-notes-varberg-calculus-c0414-q05
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 1
question_label: Problem 1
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
duplicate_of: calc1-notes-varberg-calculus-c0414-q07
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q07
- calc1-notes-varberg-calculus-c0414-q08
- calc1-notes-varberg-calculus-c0414-q06
---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. Use the slope field to sketch the solution that satisfies the given initial condition. In each case, find $\lim_{x\to\infty} y(x)$ and approximate $y(2)$.

$$y(0) = 5$$

![Slope field for y' = 0.1 y (12 - y) on 0 <= x <= 3 and 0 <= y <= 20](/diagrams/calc1-notes-varberg-calculus-c0414-q05-fig1.svg)

## Hint

Read the field row by row. All segments at a given height $y$ have the same slope, so $f$ depends only on $y$. The slope is zero at $y=12$ and the arrows point up below $12$ and down above it.

## Solution

The field depends only on $y$, vanishes along $y=12$, and has slope about $3.6$ at $y=6$. These readings match
$$y' = 0.1\,y(12-y).$$
Since $y' > 0$ for $0<y<12$, any solution starting at $y(0)=5$ increases toward the equilibrium $y=12$, so
$$\lim_{x\to\infty} y(x) = \boxed{12}.$$
The equation is logistic with carrying capacity $12$ and $k=0.1$. With $y(0)=5$,
$$y(x) = \frac{12}{1+\left(\frac{12}{5}-1\right)e^{-1.2x}} = \frac{12}{1+1.4e^{-1.2x}},$$
so
$$y(2) = \frac{12}{1+1.4e^{-2.4}} \approx \boxed{10.65}.$$
Reading the solution off the slope field gives approximately $10.5$.

## Rubric Notes

Official answer key: $\lim_{t\to\infty} y(t) = 12$ and $y(2) \approx 10.5$.
