---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q034"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 81
question_label: "7.2 Exercise 81"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 402)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that

$$f(t) = f(a) + \sum_{i=1}^{n}\frac{f^{(i)}(a)}{i!}(t-a)^i + \int_a^t \frac{(t-x)^n}{n!}f^{(n+1)}(x)\,dx,$$

provided that $f$ can be differentiated $n+1$ times.

## Hint

Prove it by induction on $n$. The case $n = 0$ is the Fundamental Theorem of Calculus. The induction step is one integration by parts of the remainder.

## Solution

We prove the formula by induction on $n$.

For $n = 0$ it reads $f(t) = f(a) + \int_a^t f'(x)\,dx$, which is the Fundamental Theorem of Calculus.

Assume the formula holds for $n - 1$:

$$f(t) = f(a) + \sum_{i=1}^{n-1}\frac{f^{(i)}(a)}{i!}(t-a)^i + \int_a^t \frac{(t-x)^{n-1}}{(n-1)!}f^{(n)}(x)\,dx.$$

Integrate the remainder by parts with $u = f^{(n)}(x)$ and $dv = \frac{(t-x)^{n-1}}{(n-1)!}dx$. Then $du = f^{(n+1)}(x)dx$ and $v = -\frac{(t-x)^n}{n!}$, so

$$
\begin{aligned}
\int_a^t \frac{(t-x)^{n-1}}{(n-1)!}f^{(n)}(x)\,dx &= \left[-f^{(n)}(x)\frac{(t-x)^n}{n!}\right]_a^t + \int_a^t \frac{(t-x)^n}{n!}f^{(n+1)}(x)\,dx \\
&= \frac{f^{(n)}(a)}{n!}(t-a)^n + \int_a^t \frac{(t-x)^n}{n!}f^{(n+1)}(x)\,dx,
\end{aligned}
$$

because the boundary term at $x = t$ vanishes. Substituting into the induction hypothesis gives the formula for $n$:

$$\boxed{f(t) = f(a) + \sum_{i=1}^{n}\frac{f^{(i)}(a)}{i!}(t-a)^i + \int_a^t \frac{(t-x)^n}{n!}f^{(n+1)}(x)\,dx}.$$

