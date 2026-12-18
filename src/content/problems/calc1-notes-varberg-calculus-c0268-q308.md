---
id: "calc1-notes-varberg-calculus-c0268-q308"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.5"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps55"
question_number: 57
question_label: "57"
language: "en"
topics:
  - "definite-integrals"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 313 / book p. 308)"
rubric_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)"
---

## Problem

Let $f(x) = |\sin x|\sin(\cos x)$.

(a) Is $f$ even, odd, or neither?

(b) Note that $f$ is periodic. What is its period?

(c) Evaluate the definite integral of $f$ for each of the following intervals: $\left[0,\frac{\pi}{2}\right]$, $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$, $\left[0,\frac{3\pi}{2}\right]$, $\left[-\frac{3\pi}{2},\frac{3\pi}{2}\right]$, $[0,2\pi]$, $\left[\frac{\pi}{6},\frac{13\pi}{6}\right]$, $\left[\frac{\pi}{6},\frac{4\pi}{3}\right]$, $\left[\frac{13\pi}{6},\frac{10\pi}{3}\right]$.

## Hint

Check $f(-x)$ for (a), use $|\sin x|$ for (b), and use symmetry and periodicity in (c).

## Solution

(a) $f(-x) = |\sin(-x)|\sin(\cos(-x)) = |\sin x|\sin(\cos x) = f(x)$, so $f$ is even.

(b) $|\sin x|$ has period $\pi$ and $\cos x$ has period $2\pi$, so the period of $f$ is $\boxed{2\pi}$.

(c) Using a graphing calculator:

| Interval | Value of integral |
| --- | --- |
| $\left[0,\frac{\pi}{2}\right]$ | $\boxed{0.46}$ |
| $\left[-\frac{\pi}{2},\frac{\pi}{2}\right]$ | $\boxed{0.92}$ |
| $\left[0,\frac{3\pi}{2}\right]$ | $\boxed{-0.46}$ |
| $\left[-\frac{3\pi}{2},\frac{3\pi}{2}\right]$ | $\boxed{-0.92}$ |
| $[0,2\pi]$ | $\boxed{0}$ |
| $\left[\frac{\pi}{6},\frac{13\pi}{6}\right]$ | $\boxed{0}$ |
| $\left[\frac{\pi}{6},\frac{4\pi}{3}\right]$ | $\boxed{-0.44}$ |
| $\left[\frac{13\pi}{6},\frac{10\pi}{3}\right]$ | $\boxed{-0.44}$ |

## Rubric Notes

Official answer key: (a) even. (b) $2\pi$. (c) $0.46, 0.92, -0.46, -0.92, 0, 0, -0.44, -0.44$.
