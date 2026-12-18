---
id: "calc1-notes-varberg-calculus-c0268-q217"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 48
question_label: "48"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q217.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^{\pi/6}\frac{\sin u}{\cos u}\,du$$

## Hint

Let $v = \cos u$, so $dv = -\sin u\,du$.

## Solution

$$\int_0^{\pi/6}\frac{\sin u}{\cos u}du = -\int_1^{\sqrt3/2}\frac{dv}{v} = \boxed{\ln\frac{2}{\sqrt3}}.$$
