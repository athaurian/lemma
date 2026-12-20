---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q208
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.2
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps32
question_number: 14
question_label: '14'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q208.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 169 / book p. 160)
has_diagram: false
---

## Problem

Use the Concavity Theorem to determine where the given function is concave up and where it is concave down. Also find all inflection points.

$$f(z) = z^2 - \frac{1}{z^2}$$

## Hint

Differentiate twice and put the second derivative over a common denominator; note the domain excludes $z = 0$.

## Solution

Differentiate:

$$f'(z) = 2z + \frac{2}{z^3}, \qquad f''(z) = 2 - \frac{6}{z^4} = \frac{2(z^4 - 3)}{z^4}.$$

The domain is $z \neq 0$. Since $z^4 > 0$, the sign of $f''$ is the sign of $z^4 - 3$, which is negative for $0 < |z| < 3^{1/4}$ and positive for $|z| > 3^{1/4}$.

- Concave down on $(-3^{1/4}, 0) \cup (0, 3^{1/4})$.
- Concave up on $(-\infty, -3^{1/4}) \cup (3^{1/4}, \infty)$.

At $z = \pm 3^{1/4}$ the concavity changes. There $z^2 = \sqrt{3}$ and $\frac{1}{z^2} = \frac{1}{\sqrt{3}}$, so

$$f(\pm 3^{1/4}) = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{2}{\sqrt{3}} = \frac{2\sqrt{3}}{3}.$$

The inflection points are $\left(3^{1/4}, \tfrac{2\sqrt{3}}{3}\right)$ and $\left(-3^{1/4}, \tfrac{2\sqrt{3}}{3}\right)$.
