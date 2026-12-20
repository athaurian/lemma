---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q059"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q059.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
---

## Problem

The circle $x = a\cos t$, $y = a\sin t$, $0 \le t \le 2\pi$, is revolved about the line $x = b$, $0 < a < b$, thus generating a torus (doughnut). Find its surface area.

## Hint

The distance from a point of the circle to the axis of revolution $x = b$ is $b - x$. Use $S = \int 2\pi(b-x)\,ds$.

## Solution

A point of the circle at parameter $t$ is $(a\cos t, a\sin t)$, at distance $b - a\cos t$ from the vertical line $x = b$. Since $a < b$ this distance is positive. Also

$$ds = \sqrt{(dx/dt)^2 + (dy/dt)^2}\,dt = \sqrt{a^2\sin^2 t + a^2\cos^2 t}\,dt = a\,dt.$$

Therefore

$$S = \int_0^{2\pi} 2\pi(b - a\cos t)\,a\,dt = 2\pi a\left[bt - a\sin t\right]_0^{2\pi} = 2\pi a(2\pi b) = 4\pi^2 ab.$$

\boxed{4\pi^2 ab}
