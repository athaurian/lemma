---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q82"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 54
question_label: "4.4 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q82.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 251)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 35-58, use the Substitution Rule for Definite Integrals to evaluate each definite integral.

$$\int_{-\pi/2}^{\pi/2} (\cos 3x + \sin 5x)\,dx$$

## Hint

$\sin 5x$ is odd, so its integral over the symmetric interval is zero. $\cos 3x$ is even, so double the integral over $[0, \pi/2]$.

## Solution

The integrand splits into an even part and an odd part on the symmetric interval:
$$\int_{-\pi/2}^{\pi/2} \sin 5x\,dx = 0 \quad (\text{odd integrand}),$$
$$\int_{-\pi/2}^{\pi/2} \cos 3x\,dx = 2\int_0^{\pi/2} \cos 3x\,dx = 2\left[\frac{\sin 3x}{3}\right]_0^{\pi/2} = \frac23\sin\frac{3\pi}{2} = -\frac23.$$
Hence
$$\int_{-\pi/2}^{\pi/2} (\cos 3x + \sin 5x)\,dx = \boxed{-\frac23}.$$
