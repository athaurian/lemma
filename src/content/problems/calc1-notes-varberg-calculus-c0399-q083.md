---
id: "calc1-notes-varberg-calculus-c0399-q083"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 48
question_label: "48"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the logistic equation with initial condition $y(0) = y_0$. Assuming $y_0 < L$, for what values of $t$ is the graph of the population size $y(t)$ concave up?

## Hint

Differentiate $y^{\prime} = ky(L-y)$ to get $y^{\prime\prime} = ky^{\prime}(L-2y)$.

## Solution

$y^{\prime\prime} = k y^{\prime}(L-2y)$. For $y_0<L$ we have $y^{\prime}>0$, so $y^{\prime\prime}>0$ exactly when $y < L/2$. Thus the graph is concave up for $\boxed{0\le t < t^*}$, where $t^*$ is the time at which $y = L/2$, namely $e^{-kLt^*} = \frac{L-y_0}{y_0}$, i.e. $t^* = \frac{1}{kL}\ln\frac{L-y_0}{y_0}$ (if $y_0 < L/2$; otherwise it is concave down from the start).
