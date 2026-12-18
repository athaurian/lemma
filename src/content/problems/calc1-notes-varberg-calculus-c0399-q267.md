---
id: "calc1-notes-varberg-calculus-c0399-q267"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review: Sample Test Problems"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-9-sample"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0399-q267.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate the integral.

$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx$$

## Hint

Use the partial fraction decomposition $\dfrac{A}{x}+\dfrac{B}{x^2}+\dfrac{Cx+D}{x^2+3}$.

## Solution

Write

$$\frac{4x^2+3x+6}{x^2(x^2+3)} = \frac{A}{x}+\frac{B}{x^2}+\frac{Cx+D}{x^2+3}.$$

Multiplying by $x^2(x^2+3)$ gives

$$4x^2+3x+6 = Ax(x^2+3)+B(x^2+3)+(Cx+D)x^2 = (A+C)x^3+(B+D)x^2+3Ax+3B.$$

Comparing coefficients gives $3A = 3$, $3B = 6$, $A+C = 0$ and $B+D = 4$, hence $A = 1$, $B = 2$, $C = -1$ and $D = 2$. Therefore

$$\frac{4x^2+3x+6}{x^2(x^2+3)} = \frac{1}{x}+\frac{2}{x^2}+\frac{2-x}{x^2+3}.$$

Integrating term by term,

$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx = \int \frac{dx}{x}+2\int \frac{dx}{x^2}+\int \frac{2\,dx}{x^2+3}-\int \frac{x\,dx}{x^2+3},$$

so

$$\int \frac{4x^2+3x+6}{x^2(x^2+3)}\,dx = \boxed{\ln|x|-\frac{2}{x}+\frac{2}{\sqrt{3}}\arctan\frac{x}{\sqrt{3}}-\frac{1}{2}\ln(x^2+3)+C}.$$
