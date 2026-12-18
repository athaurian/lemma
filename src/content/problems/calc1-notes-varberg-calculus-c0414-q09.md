---
id: calc1-notes-varberg-calculus-c0414-q09
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 5
question_label: Problem 5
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
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 425)
rubric_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)
has_diagram: true
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q10
references:
  - kind: section
    label: Section 4.5
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 222
    excerpt: Section 4.5 Graphing Functions Using Calculus Figure 1 f" – 0 – 公2 + 0 0 – 0 217 Thus, the critical points are - 2, 0, and 2; we quickly discover (Figure 1) that f¿1x2 7 0 on 1- q , - 22 and 12, q 2 and that f¿1x2 6 0 on 1- 2, 02 and (0, 2). These facts tell us where f is increasing and where it is decreasing; they also confirm that f1- 22 = 2 is a local maximum value and that f122 = - 2 is a local minimum value. Differentiating again, we get

---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. In both cases, every solution has the same oblique asymptote (see Section 4.5). Sketch the solution that satisfies the given initial condition, and find the equation of the oblique asymptote.

$$y(0) = 6$$

![Slope field for y' = x - y + 1 on -1 <= x <= 6 and -2 <= y <= 8](/diagrams/calc1-notes-varberg-calculus-c0414-q09-fig1.svg)

## Hint

The field has slope $1$ along the line $y = x$, so $y = x$ is itself a solution. Read the slope as $f(x,y) = x-y+1$.

## Solution

Along $y=x$ every segment is parallel to that line, and the slope is about $1$ there. Reading the field gives
$$y' = x-y+1.$$
Indeed, $y = x$ satisfies $y' = 1 = x-x+1$, so $y=x$ is a solution and the solution curves approach it as $x\to\infty$.

Solving the linear equation $y'+y = x+1$ with integrating factor $e^x$,
$$y = x + Ce^{-x}.$$
With $y(0)=6$, $C=6$,
$$y(x) = x + 6e^{-x}.$$
Since $6e^{-x}\to 0$, the oblique asymptote is
$$\boxed{y = x}.$$

## Rubric Notes

The official answer key lists the oblique asymptote as $y = x$.
