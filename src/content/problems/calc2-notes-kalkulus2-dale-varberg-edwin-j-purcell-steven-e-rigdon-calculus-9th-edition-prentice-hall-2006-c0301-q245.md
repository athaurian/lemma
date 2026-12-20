---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q245"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q245.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-22, solve the differential equation subject to the given condition

$$y' = xy^2, \quad y = 1 \text{ when } x = 0$$

## Hint

Separate the variables, integrate both sides, and impose the initial condition.

## Solution

Separate the variables, for $y \ne 0$:
$$\frac{dy}{y^2} = x\,dx.$$
Integrating both sides,
$$-\frac{1}{y} = \frac{x^2}{2} + C.$$
The condition $y = 1$ when $x = 0$ gives $-1 = C$, hence
$$-\frac{1}{y} = \frac{x^2}{2} - 1 = \frac{x^2 - 2}{2},$$
and therefore
$$y = -\frac{2}{x^2 - 2} = \frac{2}{2 - x^2}.$$
As a check, $y' = \frac{4x}{(2-x^2)^2}$ and $xy^2 = x\cdot\frac{4}{(2-x^2)^2}$, which agree. The solution is defined on $|x| < \sqrt{2}$.

$$\boxed{y = \frac{2}{2 - x^2}, \ |x| < \sqrt{2}}$$
