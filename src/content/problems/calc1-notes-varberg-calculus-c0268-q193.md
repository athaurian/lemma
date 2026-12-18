---
id: "calc1-notes-varberg-calculus-c0268-q193"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q193.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
audit_notes:
  - "The exponent of the inner expression is 7/8 outside a cube root, read from the span dump."
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int v\left(\sqrt[3]{3v^2+\pi}\right)^{7/8}dv$$

## Hint

Since $\left(\sqrt[3]{u}\right)^{7/8} = u^{7/24}$, let $u = 3v^2+\pi$ with $du = 6v\,dv$.

## Solution

With $u = 3v^2+\pi$ and $v\,dv = \frac{du}{6}$,

$$\int v\,u^{7/24}dv = \frac16\int u^{7/24}du = \frac16\cdot\frac{24}{31}u^{31/24}+C = \boxed{\frac{4}{31}\left(3v^2+\pi\right)^{31/24}+C}.$$
