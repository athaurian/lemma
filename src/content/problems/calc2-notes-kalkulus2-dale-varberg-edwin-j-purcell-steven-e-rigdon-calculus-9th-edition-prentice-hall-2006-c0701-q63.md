---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q63"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 18
question_label: "13.5 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q63.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 708)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 15-20, an iterated integral is given either in rectangular or polar coordinates. The double integral gives the mass of some lamina $R$. Sketch the lamina $R$ and determine the density $\delta$. Then find the mass and center of mass.

$$\int_{-\pi/2}^{\pi/2}\int_0^{\cos x} k\,dy\,dx$$

## Hint

The integrand is $k$, so $\delta=k$, and $R$ is the region under $y=\cos x$ on $-\pi/2\le x\le\pi/2$.

## Solution

Here $\delta(x,y)=k$ and $R$ is $\{-\pi/2\le x\le\pi/2,\ 0\le y\le\cos x\}$, symmetric about the $y$-axis, so $\bar{x}=0$. $$m=k\int_{-\pi/2}^{\pi/2}\cos x\,dx = 2k, \qquad M_x=k\int_{-\pi/2}^{\pi/2}\frac{\cos^2x}{2}\,dx = \frac{\pi k}{4}$$ $$\bar{y}=\frac{\pi k/4}{2k}=\boxed{\frac{\pi}{8}}$$
