---
id: "calc1-notes-varberg-calculus-c0268-q203"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "other"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
has_illegible: true
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^{-4}\sec^2\left(x^{-3}+1\right)\tan^{[?]}\left(x^{-3}+1\right)dx \quad \text{Hint: } D_x\tan x = \sec^2 x$$

[ILLEGIBLE: Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf, page 304 - the superscripts on the secant and tangent factors overlap in the span dump]

## Hint

Let $u = x^{-3}+1$, so $du = -3x^{-4}dx$, and use the hint with $v = \tan u$.

## Solution

With $u = x^{-3}+1$ and $x^{-4}dx = -\frac{du}{3}$, the integral becomes

$$-\frac13\int \sec^2 u\cdot\tan^{k}u\,du$$

for the exponent $k$ that could not be read from the source. Setting $v = \tan u$ gives $-\frac13\cdot\frac{v^{k+1}}{k+1}+C$, that is

$$\boxed{-\frac{\tan^{k+1}\left(x^{-3}+1\right)}{3(k+1)}+C}.$$
