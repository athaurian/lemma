---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q35"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Problem Set 3.7 - Solving Equations Numerically"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 35
question_label: "3.7 Exercise 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 205)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Experiment with the algorithm
$$x_{n+1} = 2x_n - ax_n^2$$
using several different values of $a$.

(a) Make a conjecture about what this algorithm computes.

(b) Prove your conjecture.

## Hint

Test small values such as $a = 2$ or $a = 4$ numerically, then recognize the iteration as Newton's Method for $f(x) = \frac1x - a$.

## Solution

**(a)** For $a > 0$ and $0 < x_1 < 2/a$, the sequence appears to converge to $1/a$. For example, with $a = 2$ and $x_1 = 0.2$:
$$x_2 = 0.32,\quad x_3 = 0.4352,\quad x_4 = 0.4916,\quad x_5 = 0.4999 \to \frac12.$$
**Conjecture:** $x_n \to \frac1a$ (the algorithm computes the reciprocal of $a$).

**(b)** Let $e_n = 1 - a x_n$. Then
$$e_{n+1} = 1 - a x_{n+1} = 1 - a(2x_n - a x_n^2) = 1 - 2a x_n + a^2 x_n^2 = (1 - a x_n)^2 = e_n^2.$$
By induction, $e_n = e_1^{2^n}$. If $|e_1| < 1$, i.e. $|1 - a x_1| < 1$, equivalently $0 < x_1 < 2/a$ (for $a>0$), then $e_n \to 0$ and therefore
$$x_n = \frac{1 - e_n}{a} \to \frac1a.$$
(The hypothesis $0 < x_1 < 2/a$ ensures convergence; outside it the iteration diverges.)

Equivalently, $x_{n+1} = 2x_n - a x_n^2$ is Newton's Method applied to $f(x) = \frac1x - a$, since
$$x - \frac{\frac1x - a}{-\frac{1}{x^2}} = x + x^2\left(\frac1x - a\right) = 2x - a x^2.$$
