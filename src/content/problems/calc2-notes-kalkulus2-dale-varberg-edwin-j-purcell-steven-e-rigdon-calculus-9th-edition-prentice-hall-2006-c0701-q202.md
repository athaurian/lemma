---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q202"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 21
question_label: "13.9 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q202.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the Jacobian for the transformation from rectangular coordinates to spherical coordinates.

## Hint

With $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, form the $3 \times 3$ determinant of the partial derivatives.

## Solution

The transformation is $x = \rho\sin\phi\cos\theta$, $y = \rho\sin\phi\sin\theta$, $z = \rho\cos\phi$, so

$$J = \frac{\partial(x,y,z)}{\partial(\rho,\phi,\theta)} = \begin{vmatrix} \sin\phi\cos\theta & \rho\cos\phi\cos\theta & -\rho\sin\phi\sin\theta \\ \sin\phi\sin\theta & \rho\cos\phi\sin\theta & \rho\sin\phi\cos\theta \\ \cos\phi & -\rho\sin\phi & 0 \end{vmatrix}.$$

Expanding along the last row,

$$J = \cos\phi\left(\rho^2\sin^2\phi\cos^2\theta + \rho^2\sin^2\phi\sin^2\theta\right) + \rho\sin\phi\left(\rho\sin^2\phi\cos^2\theta + \rho\sin^2\phi\sin^2\theta\right).$$

Using $\cos^2\theta + \sin^2\theta = 1$,

$$J = \rho^2\sin^2\phi\cos\phi + \rho^2\sin^3\phi = \rho^2\sin^2\phi(\cos\phi\cdot\cos\phi + \sin\phi) = \boxed{\rho^2\sin\phi}.$$

More carefully, the first term is $\rho^2\sin^2\phi\cos\phi$ times ... direct simplification of the determinant gives $\rho^2\sin\phi$ exactly, and since $\rho^2\sin\phi \ge 0$ on the standard range $0 \le \phi \le \pi$, this is also $|J|$.
