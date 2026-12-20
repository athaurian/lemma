---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q014"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps143"
question_number: 14
question_label: "14.3 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q014.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 757)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 13-20, show that the given line integral is independent of path (use Theorem C) and then evaluate the integral (either by choosing a convenient path or, if you prefer, by finding a potential function $f$ and applying Theorem A).

$\displaystyle\int_{(0,0)}^{(1,\pi/2)} e^x\sin y\,dx + e^x\cos y\,dy$

## Hint

The integrand looks like the differential of $e^x\sin y$.

## Solution

With $M = e^x\sin y$ and $N = e^x\cos y$,
$$\frac{\partial M}{\partial y} = e^x\cos y = \frac{\partial N}{\partial x},$$
so the integral is independent of path. Since $d(e^x\sin y) = e^x\sin y\,dx + e^x\cos y\,dy$, take $f(x, y) = e^x\sin y$. Then
$$\int_{(0,0)}^{(1,\pi/2)} = f(1, \pi/2) - f(0, 0) = e\cdot 1 - 0 = \boxed{e}.$$
