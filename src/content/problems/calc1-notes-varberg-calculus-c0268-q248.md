---
id: "calc1-notes-varberg-calculus-c0268-q248"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 79
question_label: "79"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Show that $\frac12 x|x|$ is an antiderivative of $|x|$, and use this fact to get a simple formula for $\int_a^b |x|\,dx$.

## Hint

Differentiate $\frac12 x|x|$ separately for $x > 0$ and $x < 0$.

## Solution

For $x > 0$, $\frac{d}{dx}\left(\frac12 x^2\right) = x = |x|$. For $x < 0$, $\frac{d}{dx}\left(-\frac12 x^2\right) = -x = |x|$. At $x = 0$ the function is differentiable with derivative $0 = |0|$. So $\frac12 x|x|$ is an antiderivative of $|x|$, and

$$\int_a^b |x|\,dx = \boxed{\frac12 b|b|-\frac12 a|a|}.$$

## Rubric Notes

Official answer key: $\frac12 x|x|$ is an antiderivative, and $\int_a^b |x|dx = \frac12 b|b|-\frac12 a|a|$.
