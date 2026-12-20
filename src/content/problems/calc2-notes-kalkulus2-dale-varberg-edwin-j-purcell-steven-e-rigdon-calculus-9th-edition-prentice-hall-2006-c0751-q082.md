---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q082"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps145"
question_number: 21
question_label: "14.5 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q082.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 772)"
rubric_files: []
has_diagram: false
---

## Problem

[CAS] In Problems 21-24, use a CAS to plot the parametric surface over the indicated domain and find the surface area of the resulting surface.

$\mathbf{r}(u, v) = u\sin v\,\mathbf{i} + u\cos v\,\mathbf{j} + v\,\mathbf{k}$; $-6 \le u \le 6$, $0 \le v \le \pi$

## Hint

Compute $\mathbf{r}_u \times \mathbf{r}_v$. Its norm will be $\sqrt{1 + u^2}$.

## Solution

Here $\mathbf{r}_u = (\sin v, \cos v, 0)$ and $\mathbf{r}_v = (u\cos v, -u\sin v, 1)$, so
$$\mathbf{r}_u \times \mathbf{r}_v = (\cos v, -\sin v, -u), \qquad \|\mathbf{r}_u \times \mathbf{r}_v\| = \sqrt{1 + u^2}.$$
The surface is a helicoid: for fixed $v$ it is a horizontal segment at height $v$, rotated by the angle $v$. Its area is
$$A = \int_0^\pi\int_{-6}^6 \sqrt{1 + u^2}\,du\,dv = \pi\left[u\sqrt{1+u^2} + \ln\left(u + \sqrt{1+u^2}\right)\right]_{-6}^{6} = \boxed{\pi\left(6\sqrt{37} + \ln\left(6 + \sqrt{37}\right)\right)}.
