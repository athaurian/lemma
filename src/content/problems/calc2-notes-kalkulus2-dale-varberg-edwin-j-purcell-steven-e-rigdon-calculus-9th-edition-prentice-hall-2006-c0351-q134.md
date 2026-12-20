---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q134
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.5'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps65
question_number: 34
question_label: '34'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 363 / book p. 354)
has_diagram: false
---
## Problem

The equation for logistic growth is
$$\frac{dy}{dt} = ky(L-y)$$
Show that this differential equation has the solution
$$y = \frac{Ly_0}{y_0 + (L-y_0)e^{-Lkt}}$$
Hint: $\frac{1}{y(L-y)} = \frac{1}{Ly} + \frac{1}{L(L-y)}$.

## Hint

Separate the variables and integrate using the partial-fraction hint, then apply $y(0) = y_0$.

## Solution

Separate and integrate:
$$\int \frac{dy}{y(L-y)} = \int k\,dt.$$
By the hint,
$$\frac{1}{L}\int\left(\frac{1}{y} + \frac{1}{L-y}\right)dy = kt + C,$$
so
$$\frac{1}{L}\ln\frac{y}{L-y} = kt + C \implies \frac{y}{L-y} = Ae^{Lkt}.$$
At $t = 0$, $y = y_0$, so $A = \frac{y_0}{L-y_0}$. Solving for $y$,
$$y = \frac{LAe^{Lkt}}{1 + Ae^{Lkt}} = \frac{Ly_0e^{Lkt}}{(L-y_0) + y_0e^{Lkt}} = \frac{Ly_0}{y_0 + (L-y_0)e^{-Lkt}}.$$
At $t = 0$ this equals $y_0$, and as $t \to \infty$ it tends to $L$.
