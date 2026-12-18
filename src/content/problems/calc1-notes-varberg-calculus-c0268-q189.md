---
id: "calc1-notes-varberg-calculus-c0268-q189"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q189.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int\cos\left(\pi v-27\right)dv$$

## Hint

Let $u = \pi v-27$, so $du = \pi\,dv$.

## Solution

$$\int\cos u\,\frac{du}{\pi} = \boxed{\frac1\pi\sin(\pi v-27)+C}.$$
