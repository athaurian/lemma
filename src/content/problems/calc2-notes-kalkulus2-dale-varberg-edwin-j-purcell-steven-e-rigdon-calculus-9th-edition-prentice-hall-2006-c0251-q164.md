---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q164"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 58
question_label: "4.5 Exercise 58"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q164.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 260)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Repeat Problem 57 for $f(x) = \sin x|\sin(\sin x)|$.

## Hint

$\sin x$ is odd and $|\sin(\sin x)|$ is even, so $f$ is odd; over one period use $\int_{-\pi}^{\pi} = 0$.

## Solution

(a) $f(-x) = -\sin x|\sin(\sin x)|$, so $f$ is **odd**.

(b) Both $\sin x$ and $|\sin(\sin x)|$ have period $2\pi$, so the period is $\boxed{2\pi}$.

(c) Because $f$ is odd, any symmetric interval gives $0$: $[-\pi/2,\pi/2]$, $[-3\pi/2,3\pi/2]$ are $\boxed{0}$. Since $f$ has period $2\pi$, $\int_0^{2\pi} f = \int_{-\pi}^{\pi} f = 0$ and $\int_{\pi/6}^{13\pi/6} f = 0$: $\boxed{0}$ for both.

Numerically (graphing calculator):
- $[0,\pi/2]$: $\boxed{0.6912}$.
- $[0,3\pi/2]$: $\boxed{0.6912}$.
- $[\pi/6,4\pi/3]$: $\boxed{1.0554}$.
- $[13\pi/6,10\pi/3]$ (shift by $2\pi$): $\boxed{1.0554}$.
