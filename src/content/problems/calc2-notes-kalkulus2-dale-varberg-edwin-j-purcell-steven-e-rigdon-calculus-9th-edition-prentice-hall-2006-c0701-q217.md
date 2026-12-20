---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q217"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 11
question_label: "13.10 Concepts Test 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "true-false"
choices:
  - key: "T"
    text: "True"
  - key: "F"
    text: "False"
correct_choice: "T"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q217.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $S = \{(x,y,z): 1 \le x^2+y^2+z^2 \le 16\}$, then
$$\iiint_S dV = 84\pi$$

## Hint

$S$ is the shell between two spheres. Its volume is the difference of the two sphere volumes.

## Solution

$S$ is the region between the sphere of radius $1$ and the sphere of radius $4$, so
$$\iiint_S dV = \frac{4}{3}\pi(4^3) - \frac{4}{3}\pi(1^3) = \frac{4}{3}\pi(64-1) = \frac{4}{3}\pi\cdot 63 = 84\pi.$$
The assertion is **true**.
