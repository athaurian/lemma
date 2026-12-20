---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q278"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Chapter 11 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-review"
question_number: 42
question_label: "11.10 Sample Test 42"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q278.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 624 / book p. 615)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the (straight-line) distance between the points whose spherical coordinates are $(8,\pi/4,\pi/6)$ and $(4,\pi/3,3\pi/4)$.

## Hint

Convert both to Cartesian and use the distance formula.

## Solution

In Cartesian coordinates:

$$P_1 = (8\sin\tfrac{\pi}{6}\cos\tfrac{\pi}{4},\, 8\sin\tfrac{\pi}{6}\sin\tfrac{\pi}{4},\, 8\cos\tfrac{\pi}{6}) = (2\sqrt{2},\, 2\sqrt{2},\, 4\sqrt{3}),$$

$$P_2 = (4\sin\tfrac{3\pi}{4}\cos\tfrac{\pi}{3},\, 4\sin\tfrac{3\pi}{4}\sin\tfrac{\pi}{3},\, 4\cos\tfrac{3\pi}{4}) = (\sqrt{2},\, \sqrt{6},\, -2\sqrt{2}).$$

Then

$$d^2 = 2 + \left(2\sqrt{2}-\sqrt{6}\right)^2 + \left(4\sqrt{3}+2\sqrt{2}\right)^2 = 72-8\sqrt{3}+16\sqrt{6},$$

so $d = \sqrt{72-8\sqrt{3}+16\sqrt{6}} \approx 9.87$.
