---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "14.2 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q319.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 750)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A wire of constant density has the shape of the helix $x = a\cos t$, $y = a\sin t$, $z = bt$, $0 \le t \le 3\pi$. Find its mass and center of mass.

## Hint

$ds = \sqrt{a^2+b^2}\,dt$, and the center of mass is $\bar x = \frac{1}{m}\int x\,\delta\,ds$, likewise for $y$ and $z$.

## Solution

Here $x' = -a\sin t$, $y' = a\cos t$, $z' = b$, so $ds = \sqrt{a^2+b^2}\,dt$. With constant density $\delta$,
$$m = \delta\int_0^{3\pi}\sqrt{a^2+b^2}\,dt = 3\pi\delta\sqrt{a^2+b^2}.$$
For the center of mass, the common factor $\delta\sqrt{a^2+b^2}$ cancels:
$$\bar x = \frac{1}{3\pi}\int_0^{3\pi} a\cos t\,dt = 0, \qquad \bar y = \frac{1}{3\pi}\int_0^{3\pi} a\sin t\,dt = \frac{2a}{3\pi},$$
$$\bar z = \frac{1}{3\pi}\int_0^{3\pi} bt\,dt = \frac{3\pi b}{2}.$$
So the center of mass is $\left(0,\ \dfrac{2a}{3\pi},\ \dfrac{3\pi b}{2}\right)$.
