---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q377"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 377
question_label: "13.3 Exercise 32"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q377.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 21-32, sketch the indicated solid. Then find its volume by an iterated integration.

32. Solid in the first octant bounded by the circular cylinders $x^{2}+z^{2}=16$ and $y^{2}+z^{2}=16$ and the coordinate planes

## Hint

For fixed $z$, $0\le x\le\sqrt{16-z^{2}}$ and $0\le y\le\sqrt{16-z^{2}}$.

## Solution

For a fixed $z\\in[0,4]$, the section is the square $0\le x\le\sqrt{16-z^{2}}$, $0\le y\le\sqrt{16-z^{2}}$. Hence
$$V=\int_{0}^{4}(16-z^{2})\,dz=\left[16z-\frac{z^{3}}{3}\right]_{0}^{4}=64-\frac{64}{3}=\frac{128}{3}.$$
