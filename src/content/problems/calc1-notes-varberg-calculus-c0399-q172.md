---
id: "calc1-notes-varberg-calculus-c0399-q172"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

For the differential equation $\frac{dy}{dx}-\frac{y}{x} = x^2$, $x>0$, the integrating factor is $e^{\int(-1/x)dx}$. The general antiderivative $\int\frac{1}{x}dx$ is equal to $-\ln x+C$. (a) Multiply both sides of the differential equation by $\exp\left(\int-\frac{1}{x}dx\right) = \exp(-\ln x+C)$, and show that $\exp(-\ln x+C)$ is an integrating factor for every value of $C$. (b) Solve the resulting equation for $y$, and show that the solution agrees with the solution obtained when we assumed that $C=0$ in the integrating factor.

## Hint

$\exp(-\ln x+C) = \frac{e^C}{x}$.

## Solution

(a) Multiplying by $\frac{e^C}{x}$: $\frac{e^C}{x}\left(y^{\prime}-\frac{y}{x}\right) = e^C x$. The left side is $e^C\left(\frac{y}{x}\right)^{\prime}$, a derivative of a product, for every $C$, so $\frac{e^C}{x}$ is an integrating factor. (b) $\left(\frac{y}{x}\right)^{\prime} = x$, so $\frac{y}{x} = \frac{x^2}{2}+K$ and $y = \boxed{\frac{x^3}{2}+Kx}$, the same solution as with $C=0$ (the constants differ only in name).
