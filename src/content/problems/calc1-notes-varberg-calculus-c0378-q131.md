---
id: "calc1-notes-varberg-calculus-c0378-q131"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 73
question_label: "73"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q131.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

If $p(x)$ is a polynomial of degree $n$ and $G_1, G_2, \dots, G_{n+1}$ are successive antiderivatives of a function $g$, then by repeated integration by parts $\int p(x)g(x)\,dx = p(x)G_1(x) - p'(x)G_2(x) + p''(x)G_3(x) - \cdots + (-1)^n p^{(n)}(x)G_{n+1}(x) + C$. Use this result to find each of the following: (a) $\int (x^3-2x)e^x\,dx$ (b) $\int (x^2-3x+1)\sin x\,dx$

## Hint

Take successive antiderivatives of $e^x$ (or of $\sin x$) and alternate signs.

## Solution

(a) With $g = e^x$ all $G_k = e^x$, so the answer is $(x^3-2x)e^x - (3x^2-2)e^x + 6x e^x - 6e^x + C = \boxed{(x^3-3x^2+4x-4)e^x + C}$. (b) The antiderivatives of $\sin x$ are $-\cos x, -\sin x, \cos x, \sin x$, so the answer is $(x^2-3x+1)(-\cos x) - (2x-3)(-\sin x) + 2\cos x + C = \boxed{(-x^2+3x+1)\cos x + (2x-3)\sin x + C}$.
