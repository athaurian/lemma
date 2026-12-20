---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q246"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 6, Review and Preview Problems (Ch. 5 to Ch. 6)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-preview"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q246.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 333)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-22, solve the differential equation subject to the given condition

$$y' = \frac{\cos x}{y}, \quad y = 4 \text{ when } x = 0$$

## Hint

Separate the variables, integrate both sides, and use the initial condition to choose the branch.

## Solution

Separate the variables, for $y \ne 0$:
$$y\,dy = \cos x\,dx.$$
Integrating both sides,
$$\frac{y^2}{2} = \sin x + C.$$
The condition $y = 4$ when $x = 0$ gives $\frac{16}{2} = 8 = C$, hence
$$y^2 = 16 + 2\sin x.$$
Since $16 + 2\sin x \ge 14 > 0$ for all $x$, and $y(0) = 4 > 0$, the solution is the positive branch
$$y = \sqrt{16 + 2\sin x}.$$
As a check, $y' = \frac{\cos x}{\sqrt{16+2\sin x}} = \frac{\cos x}{y}$.

$$\boxed{y = \sqrt{16 + 2\sin x}}$$
