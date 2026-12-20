---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q333"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.6"
paper_slug: "varberg-calculus-9e-ps06"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q333.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 48)"
rubric_files: []
has_diagram: false
---

## Problem

If $f(x) = \sqrt{x^2 - 1}$ and $g(x) = 2/x$, find formulas for the following and state their domains.

(a) $(f \cdot g)(x)$
(b) $f^4(x) + g^4(x)$
(c) $(f \circ g)(x)$
(d) $(g \circ f)(x)$

## Hint

The domain of $f$ is $|x| \ge 1$ and the domain of $g$ is $x \ne 0$. For a composition, the output of the inner function must lie in the domain of the outer one.

## Solution

The domain of $f$ is $\{x : |x| \ge 1\}$ and the domain of $g$ is $\{x : x \ne 0\}$.

(a) $(f \cdot g)(x) = \sqrt{x^2 - 1} \cdot \dfrac{2}{x} = \dfrac{2\sqrt{x^2 - 1}}{x}$.
Domain: $|x| \ge 1$ (this already excludes $x = 0$).

(b) $f^4(x) + g^4(x) = \left(\sqrt{x^2 - 1}\right)^4 + \left(\dfrac{2}{x}\right)^4 = (x^2 - 1)^2 + \dfrac{16}{x^4}$.
Domain: $|x| \ge 1$.

(c) $(f \circ g)(x) = f(2/x) = \sqrt{\dfrac{4}{x^2} - 1} = \dfrac{\sqrt{4 - x^2}}{|x|}$.
Domain: $x \ne 0$ and $4/x^2 \ge 1$, that is $0 < |x| \le 2$.

(d) $(g \circ f)(x) = g\left(\sqrt{x^2 - 1}\right) = \dfrac{2}{\sqrt{x^2 - 1}}$.
Domain: $|x| \ge 1$ with $\sqrt{x^2 - 1} \ne 0$, that is $|x| > 1$.
