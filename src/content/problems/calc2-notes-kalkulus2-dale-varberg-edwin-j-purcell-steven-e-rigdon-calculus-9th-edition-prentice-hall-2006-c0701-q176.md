---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q176"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 24
question_label: "13.8 Exercise 24"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q176.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find the volume of the solid inside both of the spheres $\rho = 2\sqrt{2}\cos\phi$ and $\rho = 2$.

## Hint

The spheres meet where $2\sqrt{2}\cos\phi = 2$. For small $\phi$ the bound is $\rho = 2$, for larger $\phi$ it is $\rho = 2\sqrt{2}\cos\phi$.

## Solution

The spheres meet where $2\sqrt{2}\cos\phi = 2$, that is, $\cos\phi = \frac{\sqrt{2}}{2}$ and $\phi = \frac{\pi}{4}$. The solid inside both has $0 \le \phi \le \frac{\pi}{4}$ with $\rho \le 2$, and $\frac{\pi}{4} \le \phi \le \frac{\pi}{2}$ with $\rho \le 2\sqrt{2}\cos\phi$. Thus

$$V = \int_0^{2\pi}\int_0^{\pi/4}\int_0^{2} \rho^2\sin\phi\,d\rho\,d\phi\,d\theta + \int_0^{2\pi}\int_{\pi/4}^{\pi/2}\int_0^{2\sqrt{2}\cos\phi} \rho^2\sin\phi\,d\rho\,d\phi\,d\theta.$$

$$= 2\pi\cdot\frac{8}{3}\int_0^{\pi/4}\sin\phi\,d\phi + 2\pi\cdot\frac{16\sqrt{2}}{3}\int_{\pi/4}^{\pi/2}\cos^3\phi\sin\phi\,d\phi.$$

$$= 2\pi\cdot\frac{8}{3}\left(1 - \frac{\sqrt{2}}{2}\right) + 2\pi\cdot\frac{16\sqrt{2}}{3}\cdot\frac{1}{16} = 2\pi\left(\frac{8}{3} - \frac{4\sqrt{2}}{3} + \frac{\sqrt{2}}{3}\right) = \boxed{\frac{2\pi(8 - 3\sqrt{2})}{3}}.$$
