---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q220"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 14
question_label: "13.10 Concepts Test 14"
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
correct_choice: "F"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q220.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int_0^2\int_0^{2\pi}\int_0^1 dr\,d\theta\,dz$$ represents the volume of a right circular cylinder of radius $1$ and height $2$.

## Hint

The cylindrical volume element is $r\,dr\,d\theta\,dz$, so compare the integral as printed with $\pi r^2 h$.

## Solution

The volume of the cylinder $0\le r\le 1$, $0\le z\le 2$ is
$$\int_0^2\int_0^{2\pi}\int_0^1 r\,dr\,d\theta\,dz = \pi\cdot 1^2\cdot 2 = 2\pi.$$
The integral as printed omits the factor $r$ from the cylindrical volume element and equals
$$\int_0^2\int_0^{2\pi}\int_0^1 dr\,d\theta\,dz = 1\cdot 2\pi\cdot 2 = 4\pi,$$
twice the volume of the cylinder. It therefore does not represent that volume. The assertion is **false**.
