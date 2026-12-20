---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q933"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 33
question_label: "8.3 Exercise 33"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q933.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 450)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the graph of the normal probability density function

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-(x-\mu)^2/2\sigma^2}$$

and show, using calculus, that $\sigma$ is the distance from the mean $\mu$ to the $x$-coordinate of one of the inflection points.

## Hint

Differentiate twice. The inflection points solve $f''(x) = 0$, and $f(x) > 0$ everywhere.

## Solution

Write $f(x) = \frac{1}{\sigma\sqrt{2\pi}} e^{-(x-\mu)^2/(2\sigma^2)}$. Then

$$f'(x) = -\frac{x-\mu}{\sigma^2} f(x),$$

and by the product rule,

$$f''(x) = \left(\frac{(x-\mu)^2}{\sigma^4} - \frac{1}{\sigma^2}\right) f(x) = \frac{(x-\mu)^2 - \sigma^2}{\sigma^4} f(x).$$

Since $f(x) > 0$ for all $x$, $f''(x) = 0$ exactly when $(x-\mu)^2 = \sigma^2$, that is, $x = \mu \pm \sigma$. Because $f''$ changes sign at these points, they are the inflection points, and each is at distance $\sigma$ from the mean $\mu$.

Sketch: the graph is the bell curve.

- It is symmetric about $x = \mu$ and has maximum height $\frac{1}{\sigma\sqrt{2\pi}}$ at $x = \mu$.
- It is concave down on $(\mu-\sigma, \mu+\sigma)$ and concave up outside that interval.
- It approaches $0$ as $x \to \pm\infty$.
