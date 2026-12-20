---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-10, sketch the graph of the given parametric equation and find its length.

$x = 3t^2 + 2$, $y = 2t^3 - 1/2$; $1 \le t \le 4$

## Hint

Compute $dx/dt$ and $dy/dt$, then factor the common term out of $\sqrt{(dx/dt)^2 + (dy/dt)^2}$.

## Solution

The curve runs from $(5, 3/2)$ at $t = 1$ to $(50, 255/2)$ at $t = 4$, rising steeply as $t$ grows.

With $\frac{dx}{dt} = 6t$ and $\frac{dy}{dt} = 6t^2$,

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = 36t^2 + 36t^4 = 36t^2(1 + t^2).$$

Since $t \ge 1$,

$$L = \int_1^4 6t\sqrt{1+t^2}\,dt = \left[2(1+t^2)^{3/2}\right]_1^4 = 2\left(17^{3/2} - 2^{3/2}\right) = 34\sqrt{17} - 4\sqrt{2} \approx 134.529.$$

\boxed{34\sqrt{17} - 4\sqrt{2} \approx 134.529}
