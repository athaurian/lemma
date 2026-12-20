---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q069"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.4 - Improper Integrals: Infinite Integrands"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 57
question_label: "8.4 Exercise 57"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q069.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 455)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

By interpreting each of the following integrals as an area and then calculating this area by a $y$-integration, evaluate:

(a) $\int_0^1 \sqrt{\frac{1-x}{x}}\,dx$

(b) $\int_{-1}^1 \sqrt{\frac{1+x}{1-x}}\,dx$

## Hint

Solve $y = \sqrt{(1-x)/x}$ (respectively $y=\sqrt{(1+x)/(1-x)}$) for $x$ and integrate the horizontal width over $y \in [0,\infty)$.

## Solution

(a) The integral is the area under $y = \sqrt{\frac{1-x}{x}}$ for $0 < x \le 1$. Solving for $x$: $y^2 = \frac{1-x}{x}$ gives $x(y^2+1) = 1$, so $x = \frac{1}{1+y^2}$. Since $y$ decreases from $\infty$ to $0$ as $x$ goes from $0$ to $1$, the slice at height $y$ has width $x(y) = \frac{1}{1+y^2}$. Hence

$$\int_0^1 \sqrt{\frac{1-x}{x}}\,dx = \int_0^\infty \frac{dy}{1+y^2} = \left[\arctan y\right]_0^\infty = \frac{\pi}{2}.$$

(b) The integral is the area under $y = \sqrt{\frac{1+x}{1-x}}$ for $-1 \le x < 1$. Solving for $x$: $y^2(1-x) = 1+x$ gives $x = \frac{y^2-1}{y^2+1}$. The curve increases from $0$ to $\infty$, so the slice at height $y$ runs from $x(y)$ to $1$ and has width

$$1 - x(y) = 1 - \frac{y^2-1}{y^2+1} = \frac{2}{y^2+1}.$$

Hence

$$\int_{-1}^1 \sqrt{\frac{1+x}{1-x}}\,dx = \int_0^\infty \frac{2\,dy}{1+y^2} = 2\cdot\frac{\pi}{2} = \pi.$$