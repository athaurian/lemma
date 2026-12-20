---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q032.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 7-10, sketch the graph of the given parametric equation and find its length.

$x = t^3/3$, $y = t^2/2$; $0 \le t \le 1$

## Hint

Use $L = \int \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt$ and factor $t$ out of the radical.

## Solution

The curve is the semicubical parabola $y = \frac{1}{2}(3x)^{2/3}$, traced from $(0,0)$ at $t = 0$ to $(1/3, 1/2)$ at $t = 1$, increasing in both coordinates.

Here $\frac{dx}{dt} = t^2$ and $\frac{dy}{dt} = t$, so

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = t^4 + t^2 = t^2(t^2 + 1).$$

Since $t \ge 0$, $\sqrt{t^2(t^2+1)} = t\sqrt{t^2+1}$ and

$$L = \int_0^1 t\sqrt{t^2+1}\,dt = \left[\frac{1}{3}(t^2+1)^{3/2}\right]_0^1 = \frac{2\sqrt{2} - 1}{3} \approx 0.609.$$

\boxed{\frac{2\sqrt{2} - 1}{3} \approx 0.609}
