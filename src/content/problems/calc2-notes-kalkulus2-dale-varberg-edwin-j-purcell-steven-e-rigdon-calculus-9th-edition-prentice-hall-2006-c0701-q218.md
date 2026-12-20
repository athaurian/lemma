---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q218"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 12
question_label: "13.10 Concepts Test 12"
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
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q218.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If the top of a right circular cylinder of radius $1$ is sliced off by a plane that makes an angle of $30^\circ$ with the base of the cylinder, the area of the resulting slanted top is $2\sqrt{3}\pi/3$.

## Hint

Project the slanted top orthogonally onto the circular base: the projection has area $\pi$ and the area is multiplied by $1/\cos 30^\circ$.

## Solution

The slanted top projects orthogonally onto the disk of radius $1$, whose area is $\pi$. A plane making angle $\alpha = 30^\circ$ with the base foreshortens areas by $\cos\alpha$, so
$$\text{Area} = \frac{\pi}{\cos 30^\circ} = \frac{\pi}{\sqrt{3}/2} = \frac{2\pi}{\sqrt{3}} = \frac{2\sqrt{3}\pi}{3}.$$
The assertion is **true**.
