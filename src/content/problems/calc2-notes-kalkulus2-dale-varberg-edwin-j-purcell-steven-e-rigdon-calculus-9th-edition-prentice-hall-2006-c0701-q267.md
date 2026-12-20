---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q267"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Review Preview Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 23
question_label: "Chapter 14 Review Preview Problem 23"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q267.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 739)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The integral in Problem 22 represents the volume of some region in three-space. What is this region?

## Hint

Read the limits of Problem 22: $1 \le \rho \le 2$, $0 \le \phi \le \pi$, $0 \le \theta \le 2\pi$. The integrand $\rho^2\sin\phi$ is the spherical volume element.

## Solution

In Problem 22, $\rho$ runs from $1$ to $2$, while $\phi$ and $\theta$ cover their full ranges $0 \le \phi \le \pi$ and $0 \le \theta \le 2\pi$. Since the integrand is the spherical volume element, the region is the solid spherical shell between the spheres of radius $1$ and radius $2$ centered at the origin:

$$\{(x,y,z): 1 \le x^2 + y^2 + z^2 \le 4\}.$$

Its volume is $\frac{4\pi}{3}(2^3 - 1^3) = \frac{28\pi}{3}$, matching the value of the integral.
