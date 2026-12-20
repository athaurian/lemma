---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q153"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 1
question_label: "13.8 Exercise 1"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q153.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-6, evaluate the integral which is given in cylindrical or spherical coordinates, and describe the region $R$ of integration.

$$\int_0^{2\pi}\int_0^3\int_0^{12} r\,dz\,dr\,d\theta$$

## Hint

The integrand $r$ is exactly the cylindrical volume element factor, so the integral is a volume.

## Solution

Integrate in $z$, then $r$, then $\theta$:

$$\int_0^{2\pi}\int_0^3\int_0^{12} r\,dz\,dr\,d\theta = \int_0^{2\pi}\int_0^3 12r\,dr\,d\theta = \int_0^{2\pi} 12\cdot\frac{9}{2}\,d\theta = 2\pi\cdot 54 = \boxed{108\pi}.$$

The region is the solid cylinder $R = \{(r,\theta,z): 0 \le r \le 3,\ 0 \le \theta \le 2\pi,\ 0 \le z \le 12\}$, and the integral is its volume $\pi(3)^2(12) = 108\pi$.
