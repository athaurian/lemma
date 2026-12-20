---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q083"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 22
question_label: "14.5 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q083.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In Problems 21-24, use a CAS to plot the parametric surface over the indicated domain and find the surface area of the resulting surface.

$\mathbf{r}(u, v) = \sin u\sin v\,\mathbf{i} + \cos u\sin v\,\mathbf{j} + \sin v\,\mathbf{k}$; $0 \le u \le 2\pi$, $0 \le v \le 2\pi$

## Hint

Note that $x^2 + y^2 = \sin^2 v = z^2$, so the surface is a cone. The norm of the cross product is $\sqrt{2}\,|\sin v\cos v|$.

## Solution

Since $x^2 + y^2 = \sin^2 v = z^2$ and $z = \sin v$, the surface is the double cone $z^2 = x^2 + y^2$, $|z| \le 1$. Also,
$$\mathbf{r}_u \times \mathbf{r}_v = \left(-\sin u\sin v\cos v,\ -\cos u\sin v\cos v,\ \sin v\cos v\right),$$
whose norm is $\sqrt{2}\,|\sin v\cos v|$. Hence
$$A = \int_0^{2\pi}\int_0^{2\pi}\sqrt{2}\,|\sin v\cos v|\,du\,dv = 2\pi\sqrt{2}\cdot 4\int_0^{\pi/2}\sin v\cos v\,dv = \boxed{4\pi\sqrt{2}}.
