---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q058"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.4, Problem Set 5.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps54"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q058.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 310)"
rubric_files: []
has_diagram: false
---

## Problem

Figure 20 shows one arch of a cycloid. Its parametric equations (see Problem 18) are given by

$$x = a(t - \sin t), \quad y = a(1 - \cos t), \quad 0 \le t \le 2\pi$$

(a) Show that the area of the surface generated when this curve is revolved about the $x$-axis is

$$A = 2\sqrt{2}\pi a^2\int_0^{2\pi}(1-\cos t)^{3/2}\,dt$$

(b) With the help of the half-angle formula $1 - \cos t = 2\sin^2(t/2)$, evaluate $A$.

## Hint

Use $A = \int 2\pi y\,ds$ with $ds = 2a\sin(t/2)\,dt$ for one arch, then rewrite both sides with the half-angle formula. In (b) substitute $u = t/2$ and use $\int_0^\pi \sin^3 u\,du = 4/3$.

## Solution

(a) For one arch, $\frac{dx}{dt} = a(1-\cos t)$ and $\frac{dy}{dt} = a\sin t$, so

$$ds = \sqrt{a^2(1-\cos t)^2 + a^2\sin^2 t}\,dt = a\sqrt{2-2\cos t}\,dt = 2a\sin\frac{t}{2}\,dt,$$

since $\sin(t/2) \ge 0$ on $[0, 2\pi]$. Hence

$$A = \int_0^{2\pi} 2\pi y\,ds = \int_0^{2\pi} 2\pi a(1-\cos t)\cdot 2a\sin\frac{t}{2}\,dt = 4\pi a^2\int_0^{2\pi}(1-\cos t)\sin\frac{t}{2}\,dt.$$

Using $1-\cos t = 2\sin^2(t/2)$,

$$A = 8\pi a^2\int_0^{2\pi}\sin^3\frac{t}{2}\,dt.$$

On the other hand $(1-\cos t)^{3/2} = \left(2\sin^2\frac{t}{2}\right)^{3/2} = 2\sqrt{2}\sin^3\frac{t}{2}$, so

$$2\sqrt{2}\pi a^2\int_0^{2\pi}(1-\cos t)^{3/2}\,dt = 2\sqrt{2}\pi a^2\cdot 2\sqrt{2}\int_0^{2\pi}\sin^3\frac{t}{2}\,dt = 8\pi a^2\int_0^{2\pi}\sin^3\frac{t}{2}\,dt.$$

This equals the expression for $A$.

(b) With $u = t/2$, $dt = 2du$:

$$A = 8\pi a^2\int_0^{2\pi}\sin^3\frac{t}{2}\,dt = 16\pi a^2\int_0^\pi \sin^3 u\,du = 16\pi a^2\cdot\frac{4}{3} = \frac{64\pi a^2}{3}.$$

\boxed{A = \frac{64\pi a^2}{3}}
