---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q086"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 25
question_label: "14.5 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q086.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

Find the mass of the surface in Problem 23 if the density is proportional to the distance from the $xy$-plane.

## Hint

The density is $\delta = kz = 5ku$, and $dS = u^2\sqrt{25 + 4u^2}\,du\,dv$.

## Solution

The distance from the $xy$-plane is $|z| = 5u$ (with $u \ge 0$), so $\delta = 5ku$. Using the area element of Problem 23,
$$m = \int_0^{2\pi}\int_0^{2\pi} 5ku\cdot u^2\sqrt{25 + 4u^2}\,du\,dv = 10\pi k\int_0^{2\pi} u^3\sqrt{25 + 4u^2}\,du.$$
With $u = \frac{5}{2}\sinh t$,
$$\int u^3\sqrt{25 + 4u^2}\,du = \frac{(25 + 16\pi^2)^{5/2}}{80} - \frac{25(25 + 16\pi^2)^{3/2}}{48} + \frac{625}{24}$$
evaluated from $0$ to $2\pi$. Hence
$$m = \boxed{10\pi k\left[\frac{(25 + 16\pi^2)^{5/2}}{80} - \frac{25(25 + 16\pi^2)^{3/2}}{48} + \frac{625}{24}\right]}.
