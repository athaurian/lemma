---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q934"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 34
question_label: "8.3 Exercise 34"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q934.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

[CAS] The Pareto probability density function has the form

$$
f(x) = \begin{cases}
\frac{CM^k}{x^{k+1}} & \text{if } x \ge M, \\
0 & \text{if } x < M
\end{cases}
$$

where $k$ and $M$ are positive constants.

(a) Find the value of $C$ that makes $f(x)$ a probability density function.

(b) For the value of $C$ found in part (a), find the value of the mean $\mu$. Is the mean finite for all positive $k$? If not, how does the mean depend on $k$?

(c) For the value of $C$ found in part (a), find the variance $\sigma^2$. How does the variance depend on $k$?

## Hint

Integrate $x^{n-k-1}$ from $M$ to $\infty$. The result converges only when the exponent is negative enough, which gives the conditions on $k$.

## Solution

(a)

$$\int_M^{\infty} \frac{CM^k}{x^{k+1}}\,dx = CM^k\left[-\frac{x^{-k}}{k}\right]_M^{\infty} = CM^k\cdot\frac{M^{-k}}{k} = \frac{C}{k}.$$

Setting this equal to $1$ gives $\boxed{C = k}$.

(b) With $C = k$,

$$\mu = \int_M^{\infty} x\cdot\frac{kM^k}{x^{k+1}}\,dx = kM^k\int_M^{\infty} x^{-k}\,dx = kM^k\left[\frac{x^{1-k}}{1-k}\right]_M^{\infty}.$$

For $k > 1$ this converges to

$$\mu = kM^k\cdot\frac{M^{1-k}}{k-1} = \boxed{\frac{kM}{k-1}}.$$

For $0 < k \le 1$ the integral diverges, so the mean is not finite. The mean is therefore finite only for $k > 1$, and it depends on $k$ through $\frac{kM}{k-1}$.

(c) Similarly,

$$E[X^2] = kM^k\int_M^{\infty} x^{1-k}\,dx = \frac{kM^2}{k-2} \quad (k > 2).$$

Hence for $k > 2$,

$$\sigma^2 = \frac{kM^2}{k-2} - \left(\frac{kM}{k-1}\right)^2 = kM^2\cdot\frac{(k-1)^2 - k(k-2)}{(k-2)(k-1)^2} = \boxed{\frac{kM^2}{(k-2)(k-1)^2}}.$$

For $0 < k \le 2$ the variance is infinite, so the variance is finite only for $k > 2$.
