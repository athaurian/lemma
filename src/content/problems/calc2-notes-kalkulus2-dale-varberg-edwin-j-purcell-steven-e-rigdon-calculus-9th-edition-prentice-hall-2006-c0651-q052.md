---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q052"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps126"
question_number: 52
question_label: "12.6 Exercise 16"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q052.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 660)"
rubric_files: []
has_diagram: false
---

## Problem

16. If $w=x^{2}y+z^{2}$, $x=\rho\cos\theta\sin\phi$, $y=\rho\sin\theta\sin\phi$, and $z=\rho\cos\phi$, find
$$\left.\frac{\partial w}{\partial\theta}\right|_{\rho=2,\,\theta=\pi,\,\phi=\pi/2}$$

## Hint

Only $x$ and $y$ depend on $\theta$, since $\partial z/\partial\theta=0$. Differentiate $w$ before substituting the values.

## Solution

By the Chain Rule,
$$\frac{\partial w}{\partial\theta}=2xy\frac{\partial x}{\partial\theta}+x^{2}\frac{\partial y}{\partial\theta}+2z\frac{\partial z}{\partial\theta},$$
where
$$\frac{\partial x}{\partial\theta}=-\rho\sin\theta\sin\phi,\qquad \frac{\partial y}{\partial\theta}=\rho\cos\theta\sin\phi,\qquad \frac{\partial z}{\partial\theta}=0.$$
At $\rho=2$, $\theta=\pi$, $\phi=\pi/2$:
$$x=2(-1)(1)=-2,\qquad y=0,\qquad z=0,$$
and $\partial y/\partial\theta=2(-1)(1)=-2$. Hence
$$\left.\frac{\partial w}{\partial\theta}\right|_{\rho=2,\,\theta=\pi,\,\phi=\pi/2}=2(-2)(0)(0)+(-2)^{2}(-2)+0=-8.$$