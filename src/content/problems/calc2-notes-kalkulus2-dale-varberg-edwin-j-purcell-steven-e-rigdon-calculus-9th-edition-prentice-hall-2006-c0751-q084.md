---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q084"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 23
question_label: "14.5 Exercise 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q084.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In Problems 21-24, use a CAS to plot the parametric surface over the indicated domain and find the surface area of the resulting surface.

$\mathbf{r}(u, v) = u^2\cos v\,\mathbf{i} + u^2\sin v\,\mathbf{j} + 5u\,\mathbf{k}$; $0 \le u \le 2\pi$, $0 \le v \le 2\pi$

## Hint

The cross product has magnitude $u^2\sqrt{25 + 4u^2}$. The surface is a paraboloid of revolution.

## Solution

Here $\mathbf{r}_u = (2u\cos v, 2u\sin v, 5)$ and $\mathbf{r}_v = (-u^2\sin v, u^2\cos v, 0)$, so
$$\|\mathbf{r}_u \times \mathbf{r}_v\| = \sqrt{25u^4 + 4u^6} = u^2\sqrt{25 + 4u^2}.$$
Eliminating parameters gives $z = 5u$ and $x^2 + y^2 = u^4 = z^4/625$, a surface of revolution. The area is
$$A = \int_0^{2\pi}\int_0^{2\pi} u^2\sqrt{25 + 4u^2}\,du\,dv = 2\pi\int_0^{2\pi} u^2\sqrt{25 + 4u^2}\,du.$$
With $u = \frac{5}{2}\sinh t$,
$$\int u^2\sqrt{25 + 4u^2}\,du = \frac{\pi}{16}\sqrt{25 + 16\pi^2}\left(25 + 32\pi^2\right) - \frac{625}{64}\sinh^{-1}\left(\frac{4\pi}{5}\right),$$
so
$$A = \boxed{\frac{\pi^2}{8}\sqrt{25 + 16\pi^2}\left(25 + 32\pi^2\right) - \frac{625\pi}{32}\sinh^{-1}\left(\frac{4\pi}{5}\right)}.
