---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q04"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 40
question_label: "4.3 Exercise 40"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 242)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $G(x) = \int_0^x \sin t\,dt$.

(a) Find $G(0)$ and $G(2\pi)$.

(b) Let $y = G(x)$. Apply the First Fundamental Theorem of Calculus to obtain $dy/dx = G'(x) = \sin x$. Solve the differential equation $dy/dx = \sin x$.

(c) Find the solution to this differential equation that satisfies $y = G(0)$ when $x = 0$.

(d) Show that $\int_0^\pi \sin x\,dx = 2$.

## Hint

$\int \sin x\,dx = -\cos x + C$, and $G(2\pi)$ is the net area under one full period of $\sin$, which cancels to zero.

## Solution

**(a)** $G(0) = \int_0^0 \sin t\,dt = 0$ and $G(2\pi) = \int_0^{2\pi} \sin t\,dt = [-\cos t]_0^{2\pi} = -1 + 1 = 0$.

**(b)** Since $dy/dx = \sin x$,
$$y = \int \sin x\,dx = -\cos x + C.$$

**(c)** $y = G(0) = 0$ at $x = 0$ gives $-1 + C = 0$, so $C = 1$ and
$$y = 1 - \cos x.$$

**(d)** By the Second Fundamental Theorem,
$$\int_0^\pi \sin x\,dx = [-\cos x]_0^\pi = 1 + 1 = \boxed{2}.$$
