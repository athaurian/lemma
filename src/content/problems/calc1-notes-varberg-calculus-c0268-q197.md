---
id: "calc1-notes-varberg-calculus-c0268-q197"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q197.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int\frac{z\cos\left(\sqrt[3]{z^2+3}\right)}{\left(\sqrt[3]{z^2+3}\right)^2}dz$$

## Hint

Let $u = \sqrt[3]{z^2+3}$, so $du = \frac{2z}{3\left(z^2+3\right)^{2/3}}dz = \frac{2z}{3u^2}dz$.

## Solution

From the hint, $\frac{z\,dz}{u^2} = \frac32 du$, so

$$\int\frac{z\cos u}{u^2}dz = \frac32\int\cos u\,du = \frac32\sin u+C = \boxed{\frac32\sin\sqrt[3]{z^2+3}+C}.$$
