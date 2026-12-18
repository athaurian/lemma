---
id: "calc1-notes-varberg-calculus-c0268-q223"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.4"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps54"
question_number: 54
question_label: "54"
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q223.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)"
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-\pi/2}^{\pi/2}\left(\cos 3x+\sin 5x\right)dx$$

## Hint

$\sin 5x$ is odd over a symmetric interval, and $\cos 3x$ is even.

## Solution

$$\int_{-\pi/2}^{\pi/2}\left(\cos 3x+\sin 5x\right)dx = 2\int_0^{\pi/2}\cos 3x\,dx = 2\left[\frac{\sin 3x}{3}\right]_0^{\pi/2} = \frac23\sin\frac{3\pi}{2} = \boxed{-\frac23}.$$
