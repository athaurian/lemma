---
id: "calc1-notes-varberg-calculus-c0399-q087"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 52
question_label: "52"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q087.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

The differential equation $\frac{dy}{dt} = k(y-m)(M-y)$, $y(0) = y_0$ with $k>0$ and $0\le m<y_0<M$ is used to model some growth problems. Solve the equation and find $\lim_{t\to\infty} y$.

## Hint

Separate and use $\frac{1}{(y-m)(M-y)} = \frac{1}{M-m}\left(\frac{1}{y-m}+\frac{1}{M-y}\right)$.

## Solution

Separating, $\frac{1}{M-m}\ln\frac{y-m}{M-y} = kt+C$, so $\frac{y-m}{M-y} = \frac{y_0-m}{M-y_0}e^{(M-m)kt}$. Solving, $y = \boxed{m + \frac{(y_0-m)(M-m)e^{(M-m)kt}}{(M-y_0)+(y_0-m)e^{(M-m)kt}}}$ and $\lim_{t\to\infty} y = \boxed{M}$.
