---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q026"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 73
question_label: "7.2 Exercise 73"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q026.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 401)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $p(x)$ is a polynomial of degree $n$ and $G_1, G_2, \ldots, G_{n+1}$ are successive antiderivatives of a function $g$, then, by repeated integration by parts,

$$\int p(x)g(x)\,dx = p(x)G_1(x) - p'(x)G_2(x) + p''(x)G_3(x) - \cdots + (-1)^n p^{(n)}(x)G_{n+1}(x) + C$$

Use this result to find each of the following:

(a) $\int (x^3 - 2x)e^x \, dx$ (b) $\int (x^2 - 3x + 1)\sin x \, dx$

## Hint

In (a) every antiderivative of $e^x$ is $e^x$. In (b) the successive antiderivatives of $\sin x$ cycle through $-\cos x$, $-\sin x$, $\cos x$.

## Solution

(a) Here $p(x) = x^3 - 2x$ and $g(x) = e^x$, so $G_1 = G_2 = G_3 = G_4 = e^x$. With $p'(x) = 3x^2 - 2$, $p''(x) = 6x$, $p'''(x) = 6$,

$$\int (x^3 - 2x)e^x \, dx = e^x\left[(x^3 - 2x) - (3x^2 - 2) + 6x - 6\right] = e^x(x^3 - 3x^2 + 4x - 4) + C.$$

(b) Here $p(x) = x^2 - 3x + 1$ and $g(x) = \sin x$, so $G_1 = -\cos x$, $G_2 = -\sin x$, $G_3 = \cos x$. With $p'(x) = 2x - 3$ and $p''(x) = 2$,

$$
\begin{aligned}
\int (x^2 - 3x + 1)\sin x \, dx &= (x^2 - 3x + 1)(-\cos x) - (2x - 3)(-\sin x) + 2\cos x + C \\
&= -(x^2 - 3x - 1)\cos x + (2x - 3)\sin x + C.
\end{aligned}
$$

$$\boxed{\text{(a) } e^x(x^3 - 3x^2 + 4x - 4) + C, \qquad \text{(b) } -(x^2 - 3x - 1)\cos x + (2x - 3)\sin x + C}$$

