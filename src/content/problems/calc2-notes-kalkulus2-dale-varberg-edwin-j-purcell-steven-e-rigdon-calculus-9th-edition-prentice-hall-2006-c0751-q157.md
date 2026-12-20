---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q157"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Chapter Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ch14-review-sample-test"
question_number: 8
question_label: "Sample Test Problem 8"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q157.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 783)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate (see Problem 4b).
$$\int_{(0,0,0)}^{(1,1,4)} (yz - e^{-x})\,dx + (xz + e^y)\,dy + xy\,dz$$

## Hint

The integrand is $df$ for the potential found in Problem 4(b).

## Solution

From Problem 4(b), a potential is $f = xyz + e^{-x} + e^y$. Hence
$$\int = f(1, 1, 4) - f(0, 0, 0) = \left(4 + e^{-1} + e\right) - (0 + 1 + 1) = \boxed{2 + e + \frac{1}{e}}.
