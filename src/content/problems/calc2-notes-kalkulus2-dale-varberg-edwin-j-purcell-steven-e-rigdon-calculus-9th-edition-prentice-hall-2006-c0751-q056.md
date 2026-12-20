---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q056"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps144"
question_number: 25
question_label: "14.4 Exercise 25"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q056.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 763)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{F}(\mathbf{r}) = \mathbf{r}/\|\mathbf{r}\|^2 = (x\mathbf{i} + y\mathbf{j})/(x^2 + y^2)$.
(a) Show that $\int_C \mathbf{F}\cdot\mathbf{n}\,ds = 2\pi$, where $C$ is the circle centered at the origin of radius $a$ and $\mathbf{n} = (x\mathbf{i} + y\mathbf{j})/\sqrt{x^2 + y^2}$ is the exterior unit normal to $C$.
(b) Show that $\operatorname{div}\mathbf{F} = 0$.
(c) Explain why the results of parts (a) and (b) do not contradict the vector form of Green's Theorem.
(d) Show that if $C$ is a smooth simple closed curve then $\int_C \mathbf{F}\cdot\mathbf{n}\,ds$ equals $2\pi$ or $0$ according as the origin is inside or outside $C$.

## Hint

On the circle, $\mathbf{F}\cdot\mathbf{n}$ is constant. For (c) and (d), note the singularity at the origin.

## Solution

(a) On the circle of radius $a$, $\mathbf{F} = (x\mathbf{i} + y\mathbf{j})/a^2$ and $\mathbf{n} = (x\mathbf{i} + y\mathbf{j})/a$, so
$$\mathbf{F}\cdot\mathbf{n} = \frac{x^2 + y^2}{a^3} = \frac{a^2}{a^3} = \frac{1}{a}.$$
Hence $\int_C \mathbf{F}\cdot\mathbf{n}\,ds = \frac{1}{a}\cdot 2\pi a = 2\pi$.

(b) Writing $r^2 = x^2 + y^2$,
$$\operatorname{div}\mathbf{F} = \frac{\partial}{\partial x}\left(\frac{x}{r^2}\right) + \frac{\partial}{\partial y}\left(\frac{y}{r^2}\right) = \frac{r^2 - 2x^2}{r^4} + \frac{r^2 - 2y^2}{r^4} = \frac{2r^2 - 2r^2}{r^4} = 0.$$

(c) The vector form of Green's Theorem requires the field to be differentiable on the whole region bounded by $C$. Here $\mathbf{F}$ is not defined at the origin, which lies inside the circle. So the theorem does not apply to the disk.

(d) If the origin lies outside $C$, then on the region bounded by $C$ the field is smooth and $\operatorname{div}\mathbf{F} = 0$, so Green's Theorem gives $\int_C \mathbf{F}\cdot\mathbf{n}\,ds = 0$. If the origin is inside $C$, apply Green's Theorem to the region between $C$ and a small circle $C_a$ of radius $a$ around the origin. The divergence is zero there, and the boundary consists of $C$ plus the small circle traversed clockwise, so
$$\int_C \mathbf{F}\cdot\mathbf{n}\,ds - 2\pi = 0,$$
giving $\int_C \mathbf{F}\cdot\mathbf{n}\,ds = 2\pi$. This is the winding-number argument.
