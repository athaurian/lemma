---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q150"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 44
question_label: "4.5 Exercise 44"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q150.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-44, use symmetry to help you evaluate the given integral.

$$\int_{-\pi/4}^{\pi/4}\left(|x|\sin^2x+|x|^2\tan x\right)dx$$

## Hint

$|x|\sin^2x$ is even while $|x|^2\tan x$ is odd.

## Solution

The term $|x|^2\tan x$ is odd, so it integrates to zero; $|x|\sin^2x$ is even. Thus
$$\int_{-\pi/4}^{\pi/4}\left(|x|\sin^2x+|x|^2\tan x\right)dx = 2\int_0^{\pi/4}x\sin^2x\,dx.$$
Since $\sin^2x = \frac{1-\cos 2x}{2}$,
$$\int x\sin^2x\,dx = \frac{x^2}{4}-\frac{x\sin 2x}{4}-\frac{\cos 2x}{8},$$
so the value is
$$2\left[\frac{\pi^2}{64}-\frac{\pi}{16}+\frac18\right] = \boxed{\frac{\pi^2}{32}-\frac{\pi}{8}+\frac14}.$$
