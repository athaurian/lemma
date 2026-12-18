---
id: "calc1-notes-varberg-calculus-c0399-q170"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.7"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-7"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q170.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)"
rubric_files: []
has_diagram: false
---

## Problem

A ball is thrown straight up from ground level with an initial velocity $v_0 = 120$ feet per second. Assuming a drag coefficient of $a = 0.05$, determine each of the following: (a) the maximum altitude (b) an equation for $T$, the time when the ball hits the ground.

## Hint

Use Problem 24 with $g=32$, $a=0.05$, $y_0=0$, $v_0=120$: $v_\infty = -640$.

## Solution

$v(t) = 760e^{-0.05t}-640$ and $y(t) = -640t+15200(1-e^{-0.05t})$. (a) $v=0$ at $t = 20\ln\frac{760}{640}\approx 3.44$ s, giving $y\approx \boxed{200.5}$ feet. (b) $T$ solves $-640T+15200(1-e^{-0.05T}) = 0$, which is approximately $T\approx \boxed{7.08}$ s.
