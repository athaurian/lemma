---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q030"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 18
question_label: "8.4 Exercise 18"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q030.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 454)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

In Problems 1-32, evaluate each improper integral or show that it diverges.

$$\int_0^{27} \frac{x^{1/3}}{x^{2/3}-9}\,dx$$

## Hint

Substitute $u = x^{1/3}$, so $dx = 3u^2\,du$. The singularity at $x=27$ becomes $u=3$.

## Solution

Let $u = x^{1/3}$, so $x = u^3$ and $dx = 3u^2\,du$. As $x$ runs from $0$ to $27$, $u$ runs from $0$ to $3$. The integral becomes

$$\int_0^3 \frac{u}{u^2-9}\cdot 3u^2\,du = \int_0^3 \frac{3u^3}{u^2-9}\,du.$$

Now $\frac{3u^3}{u^2-9} = 3u + \frac{27u}{u^2-9}$ and $\frac{27u}{u^2-9} = \frac{27/2}{u-3} + \frac{27/2}{u+3}$, so an antiderivative is

$$\frac{3}{2}u^2 + \frac{27}{2}\ln|u-3| + \frac{27}{2}\ln|u+3|.$$

As $u \to 3^-$, $\frac{27}{2}\ln|u-3| \to -\infty$, so the integral diverges.