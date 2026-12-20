---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q241"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Chapter 13 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.10 Sample Test Problem 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q241.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 738)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the center of mass of the homogeneous lamina bounded by the cardioid $r = 4(1+\sin\theta)$.

## Hint

The area is $\frac{1}{2}\int r^2\,d\theta$. For $\bar y$, compute $\iint y\,dA = \int\int r^2\sin\theta\,dr\,d\theta$. Symmetry about the $y$-axis gives $\bar x = 0$.

## Solution

By symmetry about the $y$-axis, $\bar x = 0$. The area is
$$A = \frac{1}{2}\int_0^{2\pi} 16(1+\sin\theta)^2\,d\theta = 8(2\pi + 0 + \pi) = 24\pi.$$
The first moment about the $x$-axis is
$$M_x = \int_0^{2\pi}\int_0^{4(1+\sin\theta)} r\sin\theta\cdot r\,dr\,d\theta = \frac{64}{3}\int_0^{2\pi}(1+\sin\theta)^3\sin\theta\,d\theta.$$
Expanding $(1+s)^3s = s+3s^2+3s^3+s^4$ with $s = \sin\theta$ and integrating over a full period gives $0 + 3\pi + 0 + \frac{3\pi}{4} = \frac{15\pi}{4}$, so $M_x = \frac{64}{3}\cdot\frac{15\pi}{4} = 80\pi$. Hence
$$\bar y = \frac{M_x}{A} = \frac{80\pi}{24\pi} = \frac{10}{3},$$
and the center of mass is $\boxed{\left(0,\,\frac{10}{3}\right)}$.
