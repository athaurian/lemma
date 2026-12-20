---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q64"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 19
question_label: "13.5 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q64.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_0^{\pi}\int_1^3 kr^2\,dr\,d\theta$$

## Hint

Since $dA=r\,dr\,d\theta$, the integrand $kr^2=r\cdot kr$ means $\delta(r,\theta)=kr$. The region is the half-annulus $1\le r\le 3$, $0\le\theta\le\pi$.

## Solution

Here $\delta(r,\theta)=kr$ and $R$ is the half-annulus $1\le r\le 3$, $0\le\theta\le\pi$. $$m=k\int_0^{\pi}\int_1^3 r^2\,dr\,d\theta = \frac{26\pi k}{3}$$ $$M_y=k\int_0^{\pi}\int_1^3 r^3\cos\theta\,dr\,d\theta = 0, \qquad M_x=k\int_0^{\pi}\int_1^3 r^3\sin\theta\,dr\,d\theta = 40k$$ $$(\bar{x},\bar{y})=\boxed{\left(0,\frac{60}{13\pi}\right)}$$
