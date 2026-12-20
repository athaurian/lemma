---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q270"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 27
question_label: "Sample Test 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q270.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find $c$ of the Mean Value Theorem for Integrals for $f(x) = 3x^2$ on $[-4, -1]$.

## Hint

First compute the average value of $f$, then solve $f(c) =$ that average.

## Solution

The average value is
$$\frac{1}{(-1) - (-4)}\int_{-4}^{-1} 3x^2\,dx = \frac13\left[x^3\right]_{-4}^{-1} = \frac13(-1 + 64) = 21.$$
The theorem asks for $c$ in $[-4,-1]$ with $3c^2 = 21$, that is, $c = \pm\sqrt7$. Only $c = -\sqrt7$ lies in the interval, so
$$\boxed{c = -\sqrt7}.$$
