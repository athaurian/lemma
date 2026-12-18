---
id: "calc1-notes-varberg-calculus-c0414-q33"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test"
paper_slug: "calc1-notes-varberg-calculus-c0414-sample-test"
question_number: 23
question_label: "Sample Test Problem 23"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)"
rubric_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 817, answers to odd-numbered problems)"
has_diagram: false
---

## Problem

$$\int e^{t/3}\sin 3t\,dt$$

## Hint

Integrate by parts twice, returning to the original integral, or use the standard formula for $\int e^{at}\sin bt\,dt$.

## Solution

With $a = \frac{1}{3}$ and $b = 3$, use $\int e^{at}\sin bt\,dt = \frac{e^{at}(a\sin bt - b\cos bt)}{a^2+b^2} + C$. Here $a^2+b^2 = \frac{1}{9}+9 = \frac{82}{9}$, so
$$\int e^{t/3}\sin 3t\,dt = \frac{9}{82}e^{t/3}\left(\frac{1}{3}\sin 3t - 3\cos 3t\right) + C = \boxed{\frac{3}{82}e^{t/3}(\sin 3t - 9\cos 3t) + C}.$$
Equivalently, $-\frac{3}{82}e^{t/3}(9\cos 3t - \sin 3t) + C$.

## Rubric Notes

Official answer key: $-\frac{3}{82}e^{t/3}(9\cos 3t - \sin 3t) + C$.
