---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q215"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-st"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q215.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 332)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the graph of the parametric equations

$$x = t^2, \qquad y = \frac{1}{3}(t^3 - 3t)$$

Then find the length of the loop of the resulting curve.

## Hint

The loop closes where the curve crosses itself. Find the two parameter values, then integrate $\sqrt{(dx/dt)^2 + (dy/dt)^2}$.

## Solution

Since $x = t^2$, the points for $t$ and $-t$ share the same $x$-coordinate. Their $y$-values agree when

$$\frac{1}{3}(t^3 - 3t) = -\frac{1}{3}(t^3 - 3t) \Rightarrow t(t^2 - 3) = 0,$$

so the curve crosses itself at $t = \pm\sqrt{3}$, at the point $(3, 0)$. For the sketch: the branch with $t \ge 0$ leaves the origin, dips below the $x$-axis, and returns to $(3,0)$ at $t = \sqrt{3}$, while the branch with $t \le 0$ is its mirror image in the $x$-axis. The loop is traced for $-\sqrt{3} \le t \le \sqrt{3}$.

$$\frac{dx}{dt} = 2t, \qquad \frac{dy}{dt} = t^2 - 1,$$

$$\left(\frac{ds}{dt}\right)^2 = (2t)^2 + (t^2 - 1)^2 = t^4 + 2t^2 + 1 = (t^2 + 1)^2.$$

$$L = \int_{-\sqrt{3}}^{\sqrt{3}} (t^2 + 1)\, dt = \left[\frac{t^3}{3} + t\right]_{-\sqrt{3}}^{\sqrt{3}} = 2\left(\sqrt{3} + \sqrt{3}\right) = 4\sqrt{3}.$$

$$\boxed{L = 4\sqrt{3}}$$
