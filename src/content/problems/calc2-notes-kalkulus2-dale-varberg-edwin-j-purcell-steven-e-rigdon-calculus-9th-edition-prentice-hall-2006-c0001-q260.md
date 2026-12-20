---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q260"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.4"
paper_slug: "varberg-calculus-9e-ps04"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 37)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-30, plot the graph of each equation. Begin by checking for symmetries and be sure to find all $x$- and $y$-intercepts.

$$y = \frac{x}{x^2 + 1}$$

## Hint

Test whether replacing both variables by their negatives reproduces the equation.

## Solution

Replacing $x$ by $-x$ and $y$ by $-y$ gives $y = \frac{x}{x^2 + 1}$ again, so the graph is symmetric with respect to the origin. Replacing only $x$ gives $y = -\frac{x}{x^2 + 1}$, and replacing only $y$ does the same, so there is no axis symmetry.

The only intercept is $(0, 0)$, since $y = 0$ requires $x = 0$.

As $|x| \to \infty$, $y \to 0$, so the $x$-axis is a horizontal asymptote. The graph is above the $x$-axis for $x > 0$ and below it for $x < 0$. Differentiating, $y' = \frac{1 - x^2}{(x^2 + 1)^2}$, so the maximum is $(1, \tfrac12)$ and, by origin symmetry, the minimum is $(-1, -\tfrac12)$.
