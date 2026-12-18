---
id: "calc1-notes-varberg-calculus-c0399-q088"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.5"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-5"
question_number: 53
question_label: "53"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q088.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)"
rubric_files: []
has_diagram: false
---

## Problem

As a model for the production of trypsin from trypsinogen in digestion, biochemists have proposed the model $\frac{dy}{dt} = k(A-y)(B+y)$ where $k>0$, $A$ is the initial amount of trypsinogen, and $B$ is the original amount of trypsin. Solve this differential equation.

## Hint

Separate and use $\frac{1}{(A-y)(B+y)} = \frac{1}{A+B}\left(\frac{1}{A-y}+\frac{1}{B+y}\right)$.

## Solution

Assume $y(0)=0$. Separating, $\frac{1}{A+B}\ln\frac{B+y}{A-y} = kt+C$ with $C = \frac{1}{A+B}\ln\frac{B}{A}$, so $\frac{B+y}{A-y} = \frac{B}{A}e^{(A+B)kt}$ and $y = \boxed{\frac{AB\left(e^{(A+B)kt}-1\right)}{A+Be^{(A+B)kt}}}$. As $t\to\infty$, $y\to A$.
