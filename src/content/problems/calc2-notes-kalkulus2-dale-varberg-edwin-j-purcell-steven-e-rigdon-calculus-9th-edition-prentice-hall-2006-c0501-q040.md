---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q040"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 40
question_label: "9.8 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

40. Let

$$
f(x) = \begin{cases}
e^{-1/x^2} & \text{if } x \neq 0 \\
0 & \text{if } x = 0
\end{cases}
$$

(a) Show that $f'(0) = 0$ by using the definition of the derivative.

(b) Show that $f''(0) = 0$.

(c) Assuming the known fact that $f^{(n)}(0) = 0$ for all $n$, find the Maclaurin series for $f(x)$.

(d) Does the Maclaurin series represent $f(x)$?

(e) When $a = 0$, the formula in Theorem B is called Maclaurin's Formula. What is the remainder in Maclaurin's Formula for $f(x)$?

This shows that a Maclaurin series may exist and yet not represent the given function (the remainder does not tend to $0$ as $n \to \infty$).

## Hint

Use the limit $\lim_{u \to \infty} u^k e^{-u} = 0$ for every fixed $k$, with $u = 1/h^2$, in parts (a) and (b). In part (e) note that all the polynomial terms vanish.

## Solution

(a) By definition,

$$f'(0) = \lim_{h \to 0} \frac{f(h) - f(0)}{h} = \lim_{h \to 0} \frac{e^{-1/h^2}}{h}.$$

Put $u = 1/h^2$. Then $|h| = u^{-1/2}$ and

$$\left|\frac{e^{-1/h^2}}{h}\right| = \sqrt{u}\, e^{-u} \longrightarrow 0 \quad \text{as } u \to \infty,$$

since the exponential dominates every power of $u$. Hence $f'(0) = 0$.

(b) For $x \neq 0$, the chain rule gives

$$f'(x) = e^{-1/x^2} \cdot \frac{2}{x^3}, \qquad \text{so} \qquad f''(0) = \lim_{h \to 0} \frac{f'(h) - f'(0)}{h} = \lim_{h \to 0} \frac{2e^{-1/h^2}}{h^4}.$$

With $u = 1/h^2$,

$$\left|\frac{2e^{-1/h^2}}{h^4}\right| = 2u^2 e^{-u} \longrightarrow 0 \quad \text{as } u \to \infty,$$

so $f''(0) = 0$.

(c) The Maclaurin series is

$$\sum_{n=0}^{\infty} \frac{f^{(n)}(0)}{n!} x^n = \sum_{n=0}^{\infty} 0 \cdot x^n = 0.$$

(d) No. For every $x \neq 0$, $f(x) = e^{-1/x^2} > 0$, while the series sums to $0$. So the series represents $f$ only at $x = 0$.

(e) Maclaurin's Formula reads $f(x) = \sum_{k=0}^{n} \frac{f^{(k)}(0)}{k!} x^k + R_n(x)$. Since all derivatives at $0$ vanish, the polynomial part is $0$ and the remainder is

$$R_n(x) = f(x) = e^{-1/x^2} \quad (x \neq 0).$$

For fixed $x \neq 0$ this remainder is a positive constant independent of $n$, so it does not tend to $0$ as $n \to \infty$. Equivalently, in the Lagrange form $R_n(x) = \frac{f^{(n+1)}(c)}{(n+1)!}x^{n+1}$ with $c$ between $0$ and $x$, the point $c$ depends on $n$ and the expression fails to tend to $0$.
