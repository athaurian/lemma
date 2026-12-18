---
id: "calc1-notes-varberg-calculus-c0399-q260"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q260.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer jumbles the fraction and the duplicate extraction calc1-notes-varberg-calculus-c0414-q44 reads it as dy/(y sqrt(9-y^2)). The span positions on PDF p. 427 show sqrt(9-y^2) as the numerator (radical rule over 9-y^2) and y as the denominator, so the statement is sqrt(9-y^2)/y dy."
---

## Problem

Evaluate the integral.

$$\int \frac{\sqrt{9-y^2}}{y}\,dy$$

## Hint

Substitute $y = 3\sin\theta$, so $dy = 3\cos\theta\,d\theta$ and $\sqrt{9-y^2} = 3\cos\theta$.

## Solution

Let $y = 3\sin\theta$. Then $dy = 3\cos\theta\,d\theta$ and $\sqrt{9-y^2} = 3\cos\theta$, so

$$\int \frac{\sqrt{9-y^2}}{y}\,dy = \int \frac{3\cos\theta}{3\sin\theta}\cdot 3\cos\theta\,d\theta = 3\int \frac{\cos^2\theta}{\sin\theta}\,d\theta = 3\int (\csc\theta-\sin\theta)\,d\theta.$$

Hence

$$= 3\ln|\csc\theta-\cot\theta|+3\cos\theta+C.$$

Since $\csc\theta = \dfrac{3}{y}$, $\cot\theta = \dfrac{\sqrt{9-y^2}}{y}$ and $3\cos\theta = \sqrt{9-y^2}$,

$$\int \frac{\sqrt{9-y^2}}{y}\,dy = \boxed{3\ln\left|\frac{3-\sqrt{9-y^2}}{y}\right|+\sqrt{9-y^2}+C},$$

which can also be written as $3\ln\left|\dfrac{y}{3+\sqrt{9-y^2}}\right|+\sqrt{9-y^2}+C$.
