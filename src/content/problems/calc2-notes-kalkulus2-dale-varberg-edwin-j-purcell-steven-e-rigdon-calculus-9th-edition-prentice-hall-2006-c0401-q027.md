---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q027"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 74
question_label: "7.2 Exercise 74"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q027.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

The graph of $y = x\sin x$ for $x \ge 0$ is sketched in Figure 2.

![Figure 2: the first and second arches of y = x sin x](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q027-fig1.svg)

(a) Find a formula for the area of the $n$th arch.

(b) The second arch is revolved about the $y$-axis. Find the volume of the resulting solid.

## Hint

The $n$th arch lies between $x = (n-1)\pi$ and $x = n\pi$. Compute $A_n = \left|\int_{(n-1)\pi}^{n\pi} x\sin x \, dx\right|$, and use shells for (b).

## Solution

(a) The $n$th arch lies between consecutive zeros $x = (n-1)\pi$ and $x = n\pi$ of $\sin x$. Since $\int x\sin x \, dx = -x\cos x + \sin x$,

$$\int_{(n-1)\pi}^{n\pi} x\sin x \, dx = \left[-x\cos x + \sin x\right]_{(n-1)\pi}^{n\pi} = -n\pi(-1)^n + (n-1)\pi(-1)^{n-1} = (-1)^{n-1}(2n-1)\pi.$$

Taking absolute values,

$$A_n = \boxed{(2n-1)\pi}.$$

(b) On the second arch $\pi \le x \le 2\pi$ we have $\sin x \le 0$, so the height is $|x\sin x| = -x\sin x$. Shells of radius $x$ give

$$V = 2\pi\int_{\pi}^{2\pi} x(-x\sin x)\,dx = -2\pi\int_{\pi}^{2\pi} x^2\sin x \, dx.$$

Since $\int x^2\sin x \, dx = -x^2\cos x + 2x\sin x + 2\cos x$,

$$\int_{\pi}^{2\pi} x^2\sin x \, dx = \left(-4\pi^2 + 2\right) - \left(\pi^2 - 2\right) = 4 - 5\pi^2,$$

and therefore

$$V = -2\pi(4 - 5\pi^2) = \boxed{2\pi(5\pi^2 - 4)}.$$

