---
id: "calc1-notes-varberg-calculus-c0399-q262"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 36
question_label: "36"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q262.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The text layer prints a stray 3 before x and the duplicate extraction calc1-notes-varberg-calculus-c0414-q46 reads the numerator as 3x^2+a^2. The span and connected-component analysis of PDF p. 427 shows a radical rule over x^2+a^2 with no printed digit 3, so the numerator is sqrt(x^2+a^2)."
---

## Problem

Evaluate the integral.

$$\int \frac{\sqrt{x^2+a^2}}{x^4}\,dx$$

## Hint

Use the trigonometric substitution $x = a\tan\theta$.

## Solution

Let $x = a\tan\theta$, so $dx = a\sec^2\theta\,d\theta$, $\sqrt{x^2+a^2} = a\sec\theta$ and $x^4 = a^4\tan^4\theta$. Then

$$\int \frac{\sqrt{x^2+a^2}}{x^4}\,dx = \int \frac{a\sec\theta\cdot a\sec^2\theta}{a^4\tan^4\theta}\,d\theta = \frac{1}{a^2}\int \frac{\cos\theta}{\sin^4\theta}\,d\theta.$$

With $u = \sin\theta$ and $du = \cos\theta\,d\theta$,

$$\frac{1}{a^2}\int \frac{\cos\theta}{\sin^4\theta}\,d\theta = \frac{1}{a^2}\int u^{-4}\,du = -\frac{1}{3a^2u^3}+C.$$

Since $\sin\theta = \dfrac{x}{\sqrt{x^2+a^2}}$,

$$\int \frac{\sqrt{x^2+a^2}}{x^4}\,dx = \boxed{-\frac{(x^2+a^2)^{3/2}}{3a^2x^3}+C}.$$
