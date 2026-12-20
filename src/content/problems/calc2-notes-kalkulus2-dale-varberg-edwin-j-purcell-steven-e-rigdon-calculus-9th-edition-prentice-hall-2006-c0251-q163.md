---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q163"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 57
question_label: "4.5 Exercise 57"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q163.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $f(x) = |\sin x|\sin(\cos x)$.

(a) Is $f$ even, odd, or neither?

(b) Note that $f$ is periodic. What is its period?

(c) Evaluate the definite integral of $f$ for each of the following intervals: $[0,\pi/2]$, $[-\pi/2,\pi/2]$, $[0,3\pi/2]$, $[-3\pi/2,3\pi/2]$, $[0,2\pi]$, $[\pi/6,13\pi/6]$, $[\pi/6,4\pi/3]$, $[13\pi/6,10\pi/3]$.

## Hint

$|\sin x|$ is even and $\sin(\cos x)$ is even, so $f$ is even; the antiderivative of $\sin x\sin(\cos x)$ is $\cos(\cos x)$.

## Solution

(a) $|\sin(-x)|\sin(\cos(-x)) = |\sin x|\sin(\cos x)$, so $f$ is **even**.

(b) $|\sin x|$ has period $\pi$ while $\sin(\cos x)$ has period $2\pi$, so $f$ has period $\boxed{2\pi}$.

(c) On $[0,\pi]$, where $f(x) = \sin x\sin(\cos x)$, the antiderivative is $\cos(\cos x)$. Thus
$$\int_0^{\pi/2}f\,dx = \left[\cos(\cos x)\right]_0^{\pi/2} = 1-\cos 1\approx 0.4597.$$
- $[0,\pi/2]$: $1-\cos1\approx\boxed{0.4597}$.
- $[-\pi/2,\pi/2]$ (even): $2(1-\cos1)\approx\boxed{0.9192}$.
- $[0,3\pi/2]$: $(1-\cos1)+2(\cos1-1) = \cos1-1\approx\boxed{-0.4597}$.
- $[-3\pi/2,3\pi/2]$ (even): $2(\cos1-1)\approx\boxed{-0.9192}$.
- $[0,2\pi]$ (full period): $\boxed{0}$.
- $[\pi/6,13\pi/6]$ (full period): $\boxed{0}$.
- $[\pi/6,4\pi/3]$: $2\cos1-\cos\frac{\sqrt3}{2}-\cos\frac12\approx\boxed{-0.4449}$.
- $[13\pi/6,10\pi/3]$ (shift by $2\pi$): $\boxed{-0.4449}$.
