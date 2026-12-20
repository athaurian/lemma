---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q931"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 31
question_label: "8.3 Exercise 31"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q931.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A continuous random variable $X$ has a **uniform distribution** if it has a probability density function of the form

$$
f(x) = \begin{cases}
\frac{1}{b-a} & \text{if } a < x < b \\
0 & \text{if } x \le a \text{ or } x \ge b
\end{cases}
$$

(a) Show that $\int_{-\infty}^{\infty} f(x)\,dx = 1$.

(b) Find the mean $\mu$ and variance $\sigma^2$ of the uniform distribution.

(c) If $a = 0$ and $b = 10$, find the probability that $X$ is less than 2.

## Hint

The density is $1/(b-a)$ on $(a,b)$ and $0$ elsewhere. Compute the moments with $\int_a^b x^n\,dx$.

## Solution

(a) Since $f$ vanishes outside $(a,b)$,

$$\int_{-\infty}^{\infty} f(x)\,dx = \int_a^b \frac{dx}{b-a} = \frac{b-a}{b-a} = 1.$$

(b) The mean is

$$\mu = \int_a^b \frac{x}{b-a}\,dx = \frac{1}{b-a}\cdot\frac{b^2-a^2}{2} = \frac{a+b}{2}.$$

Also

$$E[X^2] = \int_a^b \frac{x^2}{b-a}\,dx = \frac{b^3-a^3}{3(b-a)} = \frac{a^2+ab+b^2}{3},$$

so

$$\sigma^2 = E[X^2] - \mu^2 = \frac{a^2+ab+b^2}{3} - \frac{(a+b)^2}{4} = \frac{4(a^2+ab+b^2)-3(a^2+2ab+b^2)}{12} = \boxed{\frac{(b-a)^2}{12}}.$$

The mean is $\boxed{\mu = \frac{a+b}{2}}$.

(c) With $a = 0$ and $b = 10$, $f(x) = 1/10$ on $(0,10)$, so

$$P(X < 2) = \int_0^2 \frac{dx}{10} = \boxed{\frac{1}{5}}.$$
