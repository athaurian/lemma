---
id: "calc1-notes-varberg-calculus-c0378-q056"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.1"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-1"
question_number: 56
question_label: "56"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)"
rubric_files: []
has_diagram: false
---

## Problem

Establish the identity $\sec x = \frac{\sin x}{\cos x} + \frac{\cos x}{1+\sin x}$ and then use it to derive the formula $\int\sec x\,dx = \ln|\sec x+\tan x| + C$.

## Hint

Put the right side over a common denominator.

## Solution

The right side is $\frac{\sin x(1+\sin x)+\cos^2 x}{\cos x(1+\sin x)} = \frac{\sin x+\sin^2 x+\cos^2 x}{\cos x(1+\sin x)} = \frac{1+\sin x}{\cos x(1+\sin x)} = \frac{1}{\cos x} = \sec x$. Integrating the identity gives $\int\sec x\,dx = \int\frac{\sin x}{\cos x}\,dx + \int\frac{\cos x}{1+\sin x}\,dx = -\ln|\cos x| + \ln|1+\sin x| = \ln\left|\frac{1+\sin x}{\cos x}\right|$. Since $\frac{1+\sin x}{\cos x} = \sec x + \tan x$, the formula follows.
