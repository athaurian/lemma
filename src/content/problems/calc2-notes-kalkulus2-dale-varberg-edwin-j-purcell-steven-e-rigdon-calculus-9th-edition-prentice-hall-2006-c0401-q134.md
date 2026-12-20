---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q134"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "7.3 Exercise 34"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q134.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that
$$\lim_{n\to\infty}\cos\frac{x}{2}\cos\frac{x}{4}\cdots\cos\frac{x}{2^{n}} = \frac{\sin x}{x}$$
by completing the following steps.

(a) $\cos\dfrac{x}{2}\cos\dfrac{x}{4}\cdots\cos\dfrac{x}{2^{n}} = \dfrac{1}{2^{n-1}}\left[\cos\dfrac{x}{2^{n}}+\cos\dfrac{3x}{2^{n}}+\cdots+\cos\dfrac{(2^{n}-1)x}{2^{n}}\right]$ (See Problem 46 of Section 0.7.)

(b) Recognize a Riemann sum leading to a definite integral.

(c) Evaluate the definite integral.

## Hint

For (a) iterate $\sin 2\theta = 2\sin\theta\cos\theta$. For (b) read the bracket as a midpoint Riemann sum over $[0,x]$.

## Solution

(a) Repeated use of $\sin 2\theta = 2\sin\theta\cos\theta$ gives

$$2^{n}\sin\frac{x}{2^{n}}\prod_{j=1}^{n}\cos\frac{x}{2^{j}} = \sin x.$$

Hence

$$\prod_{j=1}^{n}\cos\frac{x}{2^{j}} = \frac{\sin x}{2^{n}\sin(x/2^{n})}.$$

On the other hand, the sum of cosines at odd multiples,
$\sum_{k=1}^{2^{n-1}}\cos\dfrac{(2k-1)x}{2^{n}} = \dfrac{\sin x}{2\sin(x/2^{n})}$, by the same standard identity $2\sin\theta\sum_{k=1}^{M}\cos(2k-1)\theta = \sin 2M\theta$. Dividing by $2^{n-1}$ gives exactly the same expression, which proves (a).

(b) Let $\theta = x/2^{n}$ and $t_k = (2k-1)\theta$, $k = 1,\dots,2^{n-1}$. These $t_k$ are the midpoints of $2^{n-1}$ equal subintervals of $[0,x]$, each of width $\Delta = x/2^{n-1}$. Therefore

$$\frac{1}{2^{n-1}}\sum_{k=1}^{2^{n-1}}\cos t_k = \frac{1}{x}\sum_{k=1}^{2^{n-1}}(\cos t_k)\,\Delta,$$

a right-hand side that is $\dfrac{1}{x}$ times a Riemann sum for $\cos t$ on $[0,x]$.

(c) As $n\to\infty$,

$$\lim_{n\to\infty}\prod_{j=1}^{n}\cos\frac{x}{2^{j}} = \frac{1}{x}\int_{0}^{x}\cos t\,dt = \frac{\sin x}{x}.$$

$$\boxed{\lim_{n\to\infty}\cos\frac{x}{2}\cos\frac{x}{4}\cdots\cos\frac{x}{2^{n}} = \frac{\sin x}{x}}$$
