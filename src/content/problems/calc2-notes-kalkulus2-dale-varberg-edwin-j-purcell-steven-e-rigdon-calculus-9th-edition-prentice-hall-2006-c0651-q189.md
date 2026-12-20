---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q189"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps129"
question_number: 189
question_label: "12.9 Exercise 35"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q189.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 681)"
rubric_files: []
has_diagram: false
---

## Problem

35. Drawing surfaces and level curves, plus using a little common sense, can allow us to solve some constrained extremum problems. Solve the following, which are based on the functions of Figures 6 through 9 of Section 12.1.

Minimize $z=\exp(-|x|)\cos\sqrt{x^{2}+y^{2}}$ subject to
$$x^{2}+y^{2}/9=1.$$

## Hint

On the ellipse, $R=\sqrt{x^{2}+y^{2}}$ lies in $[1,3]$, where $\cos R\le 0$. Since $0<\exp(-|x|)\le 1$, multiplying by it can only increase $\cos R$.

## Solution

Let $R=\sqrt{x^{2}+y^{2}}$. On the ellipse $x^{2}=1-\frac{y^{2}}{9}$, so
$$R^{2}=1+\frac{8y^{2}}{9}\in[1,9],\qquad R\in[1,3]\subset\left[\frac{\pi}{2},\pi\right],$$
where $\cos R\le 0$. Because $0<\exp(-|x|)\le 1$,
$$z=\exp(-|x|)\cos R\ge \cos R\ge \cos 3.$$
The first inequality uses $\cos R\le 0$, the second uses that $\cos$ is decreasing on $[1,3]$.

Equality requires $x=0$ and $R=3$, that is the points $(0,\pm 3)$.

The **minimum is $\cos 3\approx -0.98999$**, at $(0,3)$ and $(0,-3)$.
