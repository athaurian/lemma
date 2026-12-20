---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q230"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 30
question_label: "7.4 Exercise 30"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q230.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $\displaystyle\int_{0}^{3}\frac{x^{3}\,dx}{\sqrt{9+x^{2}}}$ by making the substitutions

$$u = \sqrt{9+x^{2}}, \qquad u^{2} = 9+x^{2}, \qquad 2u\,du = 2x\,dx.$$

## Hint

Use $x^{2} = u^{2}-9$ and $x\,dx = u\,du$, so that $x^{3}\,dx = (u^{2}-9)u\,du$.

## Solution

Let $u = \sqrt{9+x^{2}}$. Then $x^{2} = u^{2}-9$ and $x\,dx = u\,du$, so

$$x^{3}\,dx = x^{2}\cdot x\,dx = \left(u^{2}-9\right)u\,du,$$

and the integrand becomes

$$\frac{x^{3}\,dx}{\sqrt{9+x^{2}}} = \frac{\left(u^{2}-9\right)u\,du}{u} = \left(u^{2}-9\right)du.$$

The limits: $x = 0$ gives $u = 3$, and $x = 3$ gives $u = \sqrt{18} = 3\sqrt{2}$. Hence

$$\int_{0}^{3}\frac{x^{3}\,dx}{\sqrt{9+x^{2}}} = \int_{3}^{3\sqrt{2}}\left(u^{2}-9\right)du = \left[\frac{u^{3}}{3}-9u\right]_{3}^{3\sqrt{2}}.$$

At the upper limit, $u = 3\sqrt{2}$ gives $18\sqrt{2}-27\sqrt{2} = -9\sqrt{2}$. At the lower limit, $u = 3$ gives $9-27 = -18$. Therefore

$$\boxed{\int_{0}^{3}\frac{x^{3}\,dx}{\sqrt{9+x^{2}}} = 18-9\sqrt{2}}.$$
