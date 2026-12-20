---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q076"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps106"
question_number: 39
question_label: "10.6 Exercise 39"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 554)"
rubric_files: []
has_diagram: false
---

## Problem

39. The conditions for symmetry given in the text are sufficient conditions, not necessary conditions. Give an example of a polar equation $r = f(\theta)$ whose graph is symmetric with respect to the $y$-axis, even though replacing $(r, \theta)$ by either $(-r, -\theta)$ or $(r, \pi - \theta)$ fails to yield an equivalent equation.

## Hint

Let $|r|$ be constant so the graph is a circle, but choose the sign of $r$ so that neither substitution preserves the equation.

## Solution

Take

$$r = \begin{cases} 1 & 0 \le \theta < \pi/2 \\ -1 & \pi/2 \le \theta < 3\pi/2 \\ 1 & 3\pi/2 \le \theta < 2\pi \end{cases}$$

Since $|r| = 1$ for every $\theta$, the graph is the unit circle, which is symmetric about the $y$-axis. However, at $\theta = \pi/4$:

- replacing $(r, \theta)$ by $(-r, -\theta)$ would require $-1 = -f(-\pi/4) = -f(7\pi/4) = -1$ for the new $r$ but the equation gives $r = f(\pi/4) = 1$, so the equation is not preserved.
- Replacing $(r, \theta)$ by $(r, \pi - \theta)$ gives $r = f(3\pi/4) = -1 \ne 1$.

Thus both standard tests fail even though the graph is symmetric about the $y$-axis.