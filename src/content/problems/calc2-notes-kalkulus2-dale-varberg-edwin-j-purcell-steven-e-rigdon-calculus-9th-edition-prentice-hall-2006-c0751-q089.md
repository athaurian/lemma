---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q089"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 28
question_label: "14.5 Exercise 28"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q089.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Refer to Example 3. The hemispherical surface $z = f(x, y) = \sqrt{9 - x^2 - y^2}$ has a thin metal covering with density $\delta(x, y, z) = z$. Find the mass of this covering. Note that Theorem A does not apply directly, since $f_x$ and $f_y$ are undefined on the boundary $x^2 + y^2 = 9$ of $R$. Therefore, proceed by letting $R_\varepsilon$ be the region $0 \le x^2 + y^2 \le (3 - \varepsilon)^2$, make the calculation, and then let $\varepsilon \to 0$. Discover that you get the same answer as you would if you ignored this subtle point.

## Hint

On the hemisphere $z\,dS = \sqrt{9 - r^2}\cdot\frac{3}{\sqrt{9 - r^2}}\,dA = 3\,dA$.

## Solution

For $z = \sqrt{9 - r^2}$, $dS = \dfrac{3}{\sqrt{9 - r^2}}\,dA$, so with $\delta = z = \sqrt{9 - r^2}$,
$$\delta\,dS = 3\,dA.$$
Over $R_\varepsilon$ (radius $3 - \varepsilon$),
$$m_\varepsilon = \iint_{R_\varepsilon} 3\,dA = 3\pi(3 - \varepsilon)^2.$$
Letting $\varepsilon \to 0$, $m = 27\pi$. Ignoring the singular derivative at the boundary gives the same $3\iint_R dA = 27\pi$.
