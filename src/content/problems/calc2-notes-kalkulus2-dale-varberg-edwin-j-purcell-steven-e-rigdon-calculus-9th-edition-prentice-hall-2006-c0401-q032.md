---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q032"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 79
question_label: "7.2 Exercise 79"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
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

$$
\begin{aligned}
\int_a^b f(x)\,dx &= [xf(x)]_a^b - \int_a^b xf'(x)\,dx \\
&= [(x-a)f(x)]_a^b - \int_a^b (x-a)f'(x)\,dx
\end{aligned}
$$

## Hint

Integrate by parts with $u = f(x)$ and $dv = dx$, using $v = x$ first and $v = x - a$ second.

## Solution

Since $\int dx = x$, integration by parts with $u = f(x)$, $dv = dx$, $du = f'(x)dx$ gives

$$\int_a^b f(x)\,dx = [xf(x)]_a^b - \int_a^b xf'(x)\,dx.$$

Any antiderivative of $1$ may be used for $v$. Taking instead $v = x - a$,

$$\int_a^b f(x)\,dx = [(x-a)f(x)]_a^b - \int_a^b (x-a)f'(x)\,dx.$$

Both formulas are valid for every differentiable $f$. The second is convenient because the boundary term at $x = a$ is zero.

$$\boxed{\int_a^b f(x)\,dx = [xf(x)]_a^b - \int_a^b xf'(x)\,dx = [(x-a)f(x)]_a^b - \int_a^b (x-a)f'(x)\,dx}$$

