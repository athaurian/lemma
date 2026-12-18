---
id: "calc1-notes-varberg-calculus-c0399-q169"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 24
question_label: "24"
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

The differential equation for a falling body near the earth surface with air resistance proportional to the velocity $v$ is $\frac{dv}{dt} = -g-av$, where $g=32$ feet per second per second is the acceleration of gravity and $a>0$ is the drag coefficient. Show each of the following: (a) $v(t) = (v_0-v_\infty)e^{-at}+v_\infty$, where $v_0 = v(0)$ and $v_\infty = -g/a = \lim_{t\to\infty} v(t)$ is the so-called terminal velocity. (b) If $y(t)$ denotes the altitude, then $y(t) = y_0+tv_\infty+(1/a)(v_0-v_\infty)(1-e^{-at})$.

## Hint

(a) The equation is linear: $v^{\prime}+av = -g$. (b) Integrate $v$.

## Solution

(a) The integrating factor is $e^{at}$, so $(ve^{at})^{\prime} = -ge^{at}$ and $v = -\frac{g}{a}+Ke^{-at}$. With $v(0)=v_0$: $v = (v_0-v_\infty)e^{-at}+v_\infty$, where $v_\infty = -g/a$. (b) $y = y_0+\int_0^t v(s)ds = y_0+\frac{(v_0-v_\infty)}{a}(1-e^{-at})+v_\infty t$.
