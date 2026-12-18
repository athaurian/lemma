---
id: "calc1-notes-varberg-calculus-c0268-q309"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 58
question_label: "58"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q309.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 313 / book p. 308)"
references:
  - kind: problem
    label: Problem 57
    id: calc1-notes-varberg-calculus-c0268-q308

---

## Problem

Repeat Problem 57 for $f(x) = \sin x\left|\sin\left(\sin x\right)\right|$.

## Hint

Again check $f(-x)$ and the period, then integrate numerically over the listed intervals.

## Solution

(a) $f(-x) = -\sin x\left|\sin\left(\sin x\right)\right| = -f(x)$, so $f$ is odd.

(b) Both factors have period $2\pi$, so the period of $f$ is $\boxed{2\pi}$.

(c) From a numerical evaluation:

| Interval | Value of integral |
| --- | --- |
| $\left[0,\frac{\pi}{2}\right]$ | $0.691$ |
| $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ | $0$ |
| $\left[0,\frac{3\pi}{2}\right]$ | $0.691$ |
| $\left[-\frac{3\pi}{2},\frac{3\pi}{2}\right]$ | $0$ |
| $[0,2\pi]$ | $0$ |
| $\left[\frac{\pi}{6},\frac{13\pi}{6}\right]$ | $0$ |
| $\left[\frac{\pi}{6},\frac{4\pi}{3}\right]$ | $1.055$ |
| $\left[\frac{13\pi}{6},\frac{10\pi}{3}\right]$ | $1.055$ |
