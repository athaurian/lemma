---
id: "calc1-notes-varberg-calculus-c0268-q131"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q131.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)"
---

## Problem

Find $G'(x)$.

$$G(x) = \int_{\cos x}^{\sin x} t^5\,dt$$

## Hint

Differentiate both limits with the chain rule: the upper limit contributes $+(\sin x)^5\cos x$, the lower limit contributes $-(\cos x)^5(-\sin x)$.

## Solution

$$G'(x) = \left(\sin x\right)^5\cos x - \left(\cos x\right)^5(-\sin x) = \boxed{\sin^5 x\cos x + \cos^5 x\sin x}.$$
