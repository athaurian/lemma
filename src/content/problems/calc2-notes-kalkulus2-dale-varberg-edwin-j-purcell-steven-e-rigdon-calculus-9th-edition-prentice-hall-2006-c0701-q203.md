---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q203"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "13.9 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q203.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 736)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the ellipsoid $x^2/a^2 + y^2/b^2 + z^2/c^2 = 1$ by making the change of variables $x = ua$, $y = vb$, and $z = wc$. Also, find the moment of inertia of this solid about the $z$-axis assuming that it has constant density $k$.

## Hint

The substitution sends the ellipsoid to the unit ball $u^2+v^2+w^2 \le 1$ with Jacobian $abc$. For the moment of inertia integrate $k(x^2+y^2) = k(a^2u^2 + b^2v^2)$ over the unit ball.

## Solution

With $x = ua$, $y = vb$, $z = wc$ the Jacobian is $abc$ and the ellipsoid becomes the unit ball $u^2+v^2+w^2 \le 1$. Hence

$$V = \iiint dV = abc\iiint_{\text{ball}} du\,dv\,dw = \boxed{\frac{4\pi abc}{3}}.$$

For the moment of inertia about the $z$-axis,

$$I_z = \iiint k(x^2+y^2)\,dV = k\,abc\iint_{\text{ball}} (a^2u^2 + b^2v^2)\,du\,dv\,dw.$$

By symmetry $\iint u^2\,dV = \iint v^2\,dV = \frac{1}{3}\iint (u^2+v^2+w^2)\,dV$ over the unit ball, and with spherical coordinates this is $\frac{1}{3}\cdot\frac{4\pi}{5} = \frac{4\pi}{15}$. Therefore

$$I_z = k\,abc\left(a^2 + b^2\right)\frac{4\pi}{15} = \boxed{\frac{4\pi abc k (a^2+b^2)}{15}}.$$
