---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q932"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 32
question_label: "8.3 Exercise 32"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q932.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A random variable $X$ has a **Weibull distribution** if it has probability density function

$$
f(x) = \begin{cases}
\frac{\beta}{\theta}\left(\frac{x}{\theta}\right)^{\beta-1} e^{-(x/\theta)^\beta} & \text{if } x > 0 \\
0 & \text{if } x \le 0
\end{cases}
$$

(a) Show that $\int_{-\infty}^{\infty} f(x)\,dx = 1$. (Assume $\beta > 1$.)

(b) If $\theta = 3$ and $\beta = 2$, find the mean $\mu$ and the variance $\sigma^2$.

(c) If the lifetime of a computer monitor is a random variable $X$ that has a Weibull distribution with $\theta = 3$ and $\beta = 2$ (where age is measured in years) find the probability that a monitor fails before two years.

## Hint

Substitute $u = (x/\theta)^\beta$. The moments become Gamma integrals $\int_0^{\infty} u^{p} e^{-u}\,du$.

## Solution

(a) Substitute

$$u = \left(\frac{x}{\theta}\right)^\beta, \qquad du = \frac{\beta}{\theta}\left(\frac{x}{\theta}\right)^{\beta-1} dx.$$

Then

$$\int_{-\infty}^{\infty} f(x)\,dx = \int_0^{\infty} e^{-u}\,du = 1.$$

(b) With the same substitution, $x = \theta u^{1/\beta}$, so

$$\mu = \int_0^{\infty} x f(x)\,dx = \theta\int_0^{\infty} u^{1/\beta} e^{-u}\,du = \theta\,\Gamma\left(1 + \frac{1}{\beta}\right),$$

$$E[X^2] = \theta^2\int_0^{\infty} u^{2/\beta} e^{-u}\,du = \theta^2\,\Gamma\left(1 + \frac{2}{\beta}\right).$$

For $\theta = 3$ and $\beta = 2$:

$$\mu = 3\,\Gamma\left(\frac{3}{2}\right) = \frac{3\sqrt{\pi}}{2}, \qquad \sigma^2 = 9\left(\Gamma(2) - \Gamma\left(\frac{3}{2}\right)^2\right) = 9\left(1 - \frac{\pi}{4}\right).$$

(c) With $\theta = 3$ and $\beta = 2$, $f(x) = \frac{2x}{9}e^{-x^2/9}$ for $x > 0$, so

$$P(X < 2) = \int_0^2 \frac{2x}{9}e^{-x^2/9}\,dx = \left[-e^{-x^2/9}\right]_0^2 = \boxed{1 - e^{-4/9}}.$$
