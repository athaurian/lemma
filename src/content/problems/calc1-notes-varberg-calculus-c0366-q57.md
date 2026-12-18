---
id: "calc1-notes-varberg-calculus-c0366-q57"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.7 - Probability and Random Variables"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 19
question_label: "6.7 Exercise 19"
points: null
language: "en"
topics:
  - "integral-applications"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 369)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove the three properties of the CDF in Theorem A.

## Hint

Theorem A: for a continuous random variable on $[A,B]$ with PDF $f$ and CDF $F$, (1) $F'(x)=f(x)$, (2) $F(A)=0$ and $F(B)=1$, (3) $P(a \le X \le b) = F(b)-F(a)$. Use $F(x)=\int_A^x f$.

## Solution

By definition $F(x) = P(X \le x) = \int_A^x f(t)\,dt$ for $A \le x \le B$.

1. By the Fundamental Theorem of Calculus, since $f$ is continuous, $F'(x) = f(x)$.

2. $F(A) = \int_A^A f(t)\,dt = 0$, and $F(B) = \int_A^B f(t)\,dt = 1$ because $f$ is a PDF.

3. For $A \le a \le b \le B$,
$$P(a \le X \le b) = \int_a^b f(t)\,dt = \int_A^b f(t)\,dt - \int_A^a f(t)\,dt = F(b) - F(a).$$
This proves all three properties.
