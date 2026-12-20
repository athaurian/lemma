---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q238"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 15
question_label: "13.10 Sample Test Problem 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q238.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 737)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the area of the surface of the cylinder $z^2+y^2 = 9$ lying in the first octant between the planes $y = x$ and $y = 3x$.

## Hint

Parameterize the cylinder as $(x,\,3\sin\phi,\,3\cos\phi)$. For a fixed point on the quarter circle, $x$ runs between $y/3$ and $y$.

## Solution

On the cylinder write $y = 3\sin\phi$, $z = 3\cos\phi$ with $0\le\phi\le\pi/2$ (first octant). The planes $y = x$ and $y = 3x$ give $y/3\le x\le y$, an interval of length $2y/3 = 2\sin\phi$. The surface element is $3\,d\phi$ (the arc length on the circle of radius $3$), and $x$ does not affect it, so
$$\text{Area} = \int_0^{\pi/2} 2\sin\phi\cdot 3\,d\phi = 6\left[-\cos\phi\right]_0^{\pi/2} = \boxed{6}$$
