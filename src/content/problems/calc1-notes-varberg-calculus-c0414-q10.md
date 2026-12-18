---
id: calc1-notes-varberg-calculus-c0414-q10
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0414-7-8
question_number: 6
question_label: Problem 6
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q10.py
proposed_topics:
- differential-equations
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 425)
rubric_files: []
has_diagram: true
duplicate_of: calc1-notes-varberg-calculus-c0414-q09
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q09
references:
  - kind: section
    label: Section 4.5
    source: /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf
    page: 222
    excerpt: Section 4.5 Graphing Functions Using Calculus Figure 1 f" – 0 – 公2 + 0 0 – 0 217 Thus, the critical points are - 2, 0, and 2; we quickly discover (Figure 1) that f¿1x2 7 0 on 1- q , - 22 and 12, q 2 and that f¿1x2 6 0 on 1- 2, 02 and (0, 2). These facts tell us where f is increasing and where it is decreasing; they also confirm that f1- 22 = 2 is a local maximum value and that f122 = - 2 is a local minimum value. Differentiating again, we get

---

## Problem

A slope field is given for a differential equation of the form $y' = f(x,y)$. In both cases, every solution has the same oblique asymptote (see Section 4.5). Sketch the solution that satisfies the given initial condition, and find the equation of the oblique asymptote.

$$y(0) = 8$$

![Slope field for y' = x/2 - y + 7/2 on -1 <= x <= 8 and 0 <= y <= 10](/diagrams/calc1-notes-varberg-calculus-c0414-q10-fig1.svg)

## Hint

Fit the field with a linear $f(x,y) = ax+by+d$. The slope is $1$ along the line $y = x/2+3$, which is a solution.

## Solution

Reading the field at a few points, the slope falls by $1$ for each unit increase of $y$ and rises by $1/2$ for each unit increase of $x$, with slope $\frac{7}{2}$ at the origin. So
$$y' = \frac{x}{2} - y + \frac{7}{2}.$$
The line $y = \frac{x}{2}+3$ is a solution, since its slope $\frac{1}{2}$ equals $\frac{x}{2}-\left(\frac{x}{2}+3\right)+\frac{7}{2}$.

Solving $y'+y = \frac{x}{2}+\frac{7}{2}$ with integrating factor $e^x$, a particular solution is $y_p = \frac{x}{2}+3$, so
$$y = \frac{x}{2}+3+Ce^{-x}.$$
With $y(0)=8$, $C=5$,
$$y(x) = \frac{x}{2}+3+5e^{-x}.$$
Since $5e^{-x}\to 0$, the oblique asymptote is
$$y = \boxed{\frac{x}{2}+3}.$$
