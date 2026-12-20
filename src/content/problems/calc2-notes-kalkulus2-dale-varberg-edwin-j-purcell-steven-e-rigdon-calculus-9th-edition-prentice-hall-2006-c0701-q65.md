---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q65"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 20
question_label: "13.5 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q65.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_0^{\pi/2}\int_0^{\theta} kr\,dr\,d\theta$$

## Hint

The integrand $kr$ with $dA=r\,dr\,d\theta$ gives $\delta=k$. The region is the spiral region $0\le r\le\theta$, $0\le\theta\le\pi/2$.

## Solution

Here $\delta(r,\theta)=k$ and $R$ is $\{0\le\theta\le\pi/2,\ 0\le r\le\theta\}$. $$m=k\int_0^{\pi/2}\frac{\theta^2}{2}\,d\theta = \frac{\pi^3k}{48}$$ $$M_y=k\int_0^{\pi/2}\int_0^{\theta} r^2\cos\theta\,dr\,d\theta = \frac{k}{3}\left(\frac{\pi^3}{8}-3\pi+6\right), \qquad M_x=k\int_0^{\pi/2}\int_0^{\theta} r^2\sin\theta\,dr\,d\theta = \frac{k}{3}\left(\frac{3\pi^2}{4}-6\right)$$ $$(\bar{x},\bar{y})=\boxed{\left(2-\frac{48}{\pi^2}+\frac{96}{\pi^3},\ \frac{12}{\pi}-\frac{96}{\pi^3}\right)}$$
