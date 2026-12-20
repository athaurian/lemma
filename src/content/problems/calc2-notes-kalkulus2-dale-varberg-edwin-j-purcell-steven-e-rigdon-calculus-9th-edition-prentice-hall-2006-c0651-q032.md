---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 32
question_label: "12.5 Exercise 32"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 656)"
rubric_files: []
has_diagram: false
---

## Problem

According to Theorem A, the differentiability of $f$ at $\mathbf{p}$ implies the existence of $D_{\mathbf{u}}f(\mathbf{p})$ in all directions. Show that the converse is false by considering
$$f(x,y)=\begin{cases}1 & \text{if } 0<y<x^{2}\\ 0 & \text{otherwise}\end{cases}$$
at the origin.

## Hint

Compute $D_{\mathbf{u}}f(0,0)$ for a fixed unit direction, noting that near the origin the parabolic band $0<y<x^{2}$ is thin. Then check continuity at the origin.

## Solution

Let $\mathbf{u}=(u_1,u_2)$ be a unit vector. For $t>0$ small, the point $(tu_1,tu_2)$ has $y=tu_2$ and $x^{2}=t^{2}u_1^{2}$. If $u_2\le 0$ then $y\le 0$ near the origin, so $f(tu_1,tu_2)=0$. If $u_2>0$, then $y>0$ but $y=tu_2>t^{2}u_1^{2}=x^{2}$ once $t<u_2/u_1^{2}$, so again $f=0$ near the origin. Hence $f(tu_1,tu_2)=0$ for all small $t$, and
$$D_{\mathbf{u}}f(0,0)=\lim_{t\to 0}\frac{f(tu_1,tu_2)-f(0,0)}{t}=0$$
for every direction $\mathbf{u}$.

However, $f$ is not continuous at the origin: along the parabola $y=x^{2}/2$, every point $(x,x^{2}/2)$ with $x\neq 0$ satisfies $0<y<x^{2}$, so $f=1$ there while $f(0,0)=0$. As $x\to 0$ these points approach the origin, so $f$ has no limit at the origin. Differentiability implies continuity, so $f$ is not differentiable at the origin even though all directional derivatives exist.
