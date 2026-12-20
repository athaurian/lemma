---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q085"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 24
question_label: "14.5 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q085.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 773)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In Problems 21-24, use a CAS to plot the parametric surface over the indicated domain and find the surface area of the resulting surface.

$\mathbf{r}(u, v) = \cos u\cos v\,\mathbf{i} + \cos u\sin v\,\mathbf{j} + \cos u\,\mathbf{k}$; $0 \le u \le \pi/2$, $0 \le v \le 2\pi$

## Hint

$x^2 + y^2 = \cos^2 u = z^2$, so this is a cone. The cross-product norm is $\sqrt{2}\sin u\cos u$.

## Solution

Since $x^2 + y^2 = \cos^2 u = z^2$ with $z = \cos u \ge 0$, the surface is the cone $z = \sqrt{x^2 + y^2}$ with $0 \le z \le 1$. Now
$$\mathbf{r}_u \times \mathbf{r}_v = \left(\sin u\cos u\cos v,\ \sin u\cos u\sin v,\ -\sin u\cos u\right),$$
so $\|\mathbf{r}_u \times \mathbf{r}_v\| = \sqrt{2}\sin u\cos u$. Hence
$$A = \int_0^{\pi/2}\int_0^{2\pi}\sqrt{2}\sin u\cos u\,dv\,du = 2\pi\sqrt{2}\cdot\frac{1}{2} = \boxed{\pi\sqrt{2}}.
