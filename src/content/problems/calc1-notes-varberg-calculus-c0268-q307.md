---
id: "calc1-notes-varberg-calculus-c0268-q307"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 56
question_label: "56"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q307.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 312 / book p. 307)"
---

## Problem

Integrals that occur frequently in applications are $\int_0^{2\pi}\cos^2 x\,dx$ and $\int_0^{2\pi}\sin^2 x\,dx$.

(a) Using a trigonometric identity, show that

$$\int_0^{2\pi}\left(\sin^2 x+\cos^2 x\right)dx = 2\pi.$$

(b) Show from graphical considerations that

$$\int_0^{2\pi}\cos^2 x\,dx = \int_0^{2\pi}\sin^2 x\,dx.$$

(c) Conclude that $\int_0^{2\pi}\cos^2 x\,dx = \int_0^{2\pi}\sin^2 x\,dx = \pi$.

## Hint

$\sin^2 x+\cos^2 x = 1$, and the graph of $\cos^2 x$ is the graph of $\sin^2 x$ shifted by $\pi/2$.

## Solution

(a) Since $\sin^2 x+\cos^2 x = 1$,

$$\int_0^{2\pi}\left(\sin^2 x+\cos^2 x\right)dx = \int_0^{2\pi}1\,dx = \boxed{2\pi}.$$

(b) $\cos^2 x = \sin^2\left(x+\frac{\pi}{2}\right)$, so the graph of $\cos^2 x$ is the graph of $\sin^2 x$ shifted horizontally. Over the full period $[0,2\pi]$ the shift does not change the area, so the two integrals are equal.

(c) If both integrals equal $I$, then (a) gives $2I = 2\pi$, so $I = \boxed{\pi}$.
