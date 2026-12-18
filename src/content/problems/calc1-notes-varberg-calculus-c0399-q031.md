---
id: "calc1-notes-varberg-calculus-c0399-q031"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.4"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-4"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q031.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\int \frac{\sqrt{4-x^2}}{x}\,dx$ by (a) the substitution $u=\sqrt{4-x^2}$ and (b) a trigonometric substitution. Then reconcile your answers. Hint: $\int \csc x\,dx = \ln|\csc x-\cot x|+C$.

## Hint

(a) $u=\sqrt{4-x^2}$ gives $x^2 = 4-u^2$ and $x\,dx = -u\,du$. (b) $x = 2\sin\theta$.

## Solution

(a) With $u = \sqrt{4-x^2}$, $\frac{\sqrt{4-x^2}}{x}\,dx = \frac{u}{x}\cdot\frac{-u\,du}{x} = \frac{-u^2\,du}{4-u^2}$, so the integral is $\int\left(1-\frac{4}{4-u^2}\right)du = u-\ln\left|\frac{u+2}{u-2}\right|+C = \boxed{\sqrt{4-x^2}+\ln\left|\frac{2-\sqrt{4-x^2}}{2+\sqrt{4-x^2}}\right|+C}$. (b) With $x = 2\sin\theta$, the integral is $2\int\frac{\cos^2\theta}{\sin\theta}\,d\theta = 2\ln|\csc\theta-\cot\theta|+2\cos\theta+C = \boxed{2\ln\frac{2-\sqrt{4-x^2}}{x}+\sqrt{4-x^2}+C}$. The two answers agree because $\ln\left|\frac{2-u}{2+u}\right| = \ln\frac{(2-u)^2}{x^2} = 2\ln\frac{2-u}{x}$ when $u = \sqrt{4-x^2}$.
