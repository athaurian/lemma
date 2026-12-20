---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps147"
question_number: 17
question_label: "14.7 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q134.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 782)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F} = 2z\mathbf{i} + 2y\mathbf{j} + 2\mathbf{k}$, and let $\partial S$ be the intersection of the cylinder $x^2 + y^2 = ay$ with the hemisphere $z = \sqrt{a^2 - x^2 - y^2}$, $a > 0$. Assuming distances in meters and force in newtons, find the work done by the force $\mathbf{F}$ in moving an object around $\partial S$ in the counterclockwise direction as viewed from above.

## Hint

$\operatorname{curl}\mathbf{F} = (0, 2, 0)$. Use the hemisphere cap over the disk $x^2 + y^2 \le ay$ with $\mathbf{n}\,dS = (x, y, z)\,dx\,dy/z$.

## Solution

$\operatorname{curl}\mathbf{F} = (0, 2, 0)$. Let $S$ be the part of the hemisphere over the disk $R: x^2 + y^2 \le ay$. With the upward normal, $\mathbf{n}\,dS = \frac{(x, y, z)}{z}\,dx\,dy$, so
\[
(\operatorname{curl}\mathbf{F})\cdot\mathbf{n}\,dS = \frac{2y}{z}\,dx\,dy = \frac{2y}{\sqrt{a^2 - r^2}}\,dx\,dy.
\]
In polar coordinates the disk is $0 \le \theta \le \pi$, $0 \le r \le a\sin\theta$, so
\[
W = \int_0^\pi\int_0^{a\sin\theta}\frac{2r\sin\theta}{\sqrt{a^2 - r^2}}\,r\,dr\,d\theta.
\]
The inner integral is
\[
2\sin\theta\left[\frac{a^2}{2}\sin^{-1}\frac{r}{a} - \frac{r}{2}\sqrt{a^2 - r^2}\right]_0^{a\sin\theta}.
\]
Integrating in $\theta$ and pairing $\theta$ with $\pi - \theta$ gives
\[
W = a^2\int_0^\pi \sin\theta\sin^{-1}(\sin\theta)\,d\theta - a^2\int_0^\pi \sin^2\theta|\cos\theta|\,d\theta = a^2\left(2 - \frac{2}{3}\right) = \boxed{\frac{4a^2}{3}}\text{ J}.
\]
