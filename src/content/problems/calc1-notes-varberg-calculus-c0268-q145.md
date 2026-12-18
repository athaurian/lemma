---
id: "calc1-notes-varberg-calculus-c0268-q145"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Chapter 5, Problem Set 5.3"
paper_slug: "calc1-notes-varberg-calculus-c0268-ps53"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0268-q145.py"
source_files:
  - "Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)"
---

## Problem

Let $G(x) = \int_0^x \sin t\,dt$.

(a) Find $G(0)$ and $G(2\pi)$.

(b) Let $y = G(x)$. Apply the First Fundamental Theorem of Calculus to obtain $dy/dx = G'(x) = \sin x$. Solve the differential equation $dy/dx = \sin x$.

(c) Find the solution to this differential equation that satisfies $y = G(0)$ when $x = 0$.

(d) Show that $\int_0^{\pi}\sin x\,dx = 2$.

(e) Find all relative extrema and inflection points of $G$ on the interval $[0,4\pi]$.

(f) Plot a graph of $y = G(x)$ over the interval $[0,4\pi]$.

## Hint

An antiderivative of $\sin x$ is $-\cos x$, and $G(0) = 0$ fixes the constant.

## Solution

(a) $G(0) = \boxed{0}$ and $G(2\pi) = \int_0^{2\pi}\sin t\,dt = \boxed{0}$.

(b) $y = \boxed{-\cos x+C}$.

(c) $y(0) = G(0) = 0$ gives $-1+C = 0$, so $C = 1$ and $y = \boxed{1-\cos x}$.

(d) $\int_0^{\pi}\sin x\,dx = -\cos\pi+\cos 0 = 1+1 = \boxed{2}$.

(e) $G(x) = 1-\cos x$. $G'(x) = \sin x$ vanishes at $x = 0, \pi, 2\pi, 3\pi, 4\pi$. Relative maxima at $\pi$ and $3\pi$ with value $\boxed{2}$, relative minima at $0, 2\pi, 4\pi$ with value $\boxed{0}$. Inflection points where $G''(x) = \cos x = 0$, at $x = \boxed{\frac{\pi}{2}, \frac{3\pi}{2}, \frac{5\pi}{2}, \frac{7\pi}{2}}$.

(f) The graph is the cosine wave $1-\cos x$ shifted up by $1$, with peaks at odd multiples of $\pi$ and troughs at even multiples.
