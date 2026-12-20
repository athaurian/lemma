---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q843"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 43
question_label: "8.2 Exercise 43"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q843.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 442)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

43. Graph $y = x^{1/x}$ for $x > 0$. Show what happens for very small $x$ and very large $x$. Indicate the maximum value.

## Hint

Take logarithms, compute the derivative, and study $\ln y = \frac{\ln x}{x}$.

## Solution

Set $y = x^{1/x} = e^{(\ln x)/x}$.

**Derivative.** Differentiating $\ln y = \frac{\ln x}{x}$:
$$\frac{y'}{y} = \frac{1 - \ln x}{x^2}, \qquad y' = x^{1/x}\,\frac{1 - \ln x}{x^2}$$
Since $x^{1/x} > 0$ and $x^2 > 0$, the sign of $y'$ is the sign of $1 - \ln x$: it is positive for $x < e$ and negative for $x > e$. So $y$ increases on $(0, e)$ and decreases on $(e, \infty)$.

**Maximum.** At $x = e$:
$$y(e) = e^{1/e} \approx 1.4447$$
This is the maximum value, at the point $(e, e^{1/e})$.

**Very small $x$.** $\frac{\ln x}{x} \to -\infty$, so $y \to 0$ as $x \to 0^+$.

**Very large $x$.** $\frac{\ln x}{x} \to 0$, so $y \to 1$ as $x \to \infty$.

(Also $y(1) = 1$. The graph rises from near $0$ at small $x$, passes $(1,1)$, peaks at $(e, e^{1/e})$, and levels off to the horizontal asymptote $y = 1$.)

$$\boxed{\text{Maximum } e^{1/e} \text{ at } x = e}$$
