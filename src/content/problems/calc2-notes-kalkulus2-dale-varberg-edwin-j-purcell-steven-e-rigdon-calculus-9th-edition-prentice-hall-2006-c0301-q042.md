---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q042"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q042.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 309)"
rubric_files: []
has_diagram: false
---

## Problem

Sketch the graph of the four-cusped hypocycloid $x = a\sin^3 t$, $y = a\cos^3 t$, $0 \le t \le 2\pi$, and find its length. Hint: By symmetry, you can quadruple the length of the first quadrant portion.

## Hint

Eliminate $t$ to recognize the curve, then use the parametric length formula and symmetry.

## Solution

Since $x^{2/3} + y^{2/3} = a^{2/3}(\sin^2 t + \cos^2 t) = a^{2/3}$, the curve is the astroid, which is symmetric about both axes and has cusps at $(a,0)$, $(0,a)$, $(-a,0)$ and $(0,-a)$. In the first quadrant it is the concave arc joining $(a,0)$ to $(0,a)$.

Differentiate:

$$\frac{dx}{dt} = 3a\sin^2 t\cos t, \qquad \frac{dy}{dt} = -3a\cos^2 t\sin t.$$

Then

$$\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2 = 9a^2\sin^2 t\cos^2 t\left(\sin^2 t + \cos^2 t\right) = 9a^2\sin^2 t\cos^2 t,$$

so the speed is $3a|\sin t\cos t|$. On the first quadrant ($0 \le t \le \pi/2$) this is $3a\sin t\cos t$, and by symmetry

$$\frac{L}{4} = \int_0^{\pi/2} 3a\sin t\cos t\,dt = \frac{3a}{2}\left[\sin^2 t\right]_0^{\pi/2} = \frac{3a}{2}.$$

Hence $L = 6a$.

\boxed{6a}
