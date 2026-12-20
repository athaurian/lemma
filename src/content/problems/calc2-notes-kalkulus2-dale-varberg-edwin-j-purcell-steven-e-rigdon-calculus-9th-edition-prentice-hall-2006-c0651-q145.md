---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q145"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps128"
question_number: 145
question_label: "12.8 Exercise 45"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q145.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 675)"
rubric_files: []
has_diagram: false
---

## Problem

45. In Problems 43-53, use your technology to find the point where the indicated maximum or minimum occurs and give the functional value at this point. Note that Problems 43-47 refer to the five functions from Section 12.1.

$f(x,y)=-1+\cos(y/(1+x^{2}+y^{2}))$; $-3.8\le x\le 3.8$, $-3.8\le y\le 3.8$; global minimum.

## Hint

The function is $-1+\cos\theta$ with $|\theta|<\pi$, and this increases as $|\theta|$ increases. So minimize by making $|\theta|=\left|\frac{y}{1+x^{2}+y^{2}}\right|$ as large as possible.

## Solution

On the square, $\left|\frac{y}{1+x^{2}+y^{2}}\right|\le\frac{3.8}{1+3.8^{2}}\approx 0.246<\pi$, so $\cos\theta$ is positive and decreasing in $|\theta|$. The minimum of $f=-1+\cos\theta$ occurs where $|\theta|$ is largest.

For fixed $y$, $\theta$ is largest in absolute value at $x=0$. Then
$$\theta(y)=\frac{y}{1+y^{2}},\qquad \theta'(y)=\frac{1-y^{2}}{(1+y^{2})^{2}},$$
so $|\theta|$ is largest at $y=\pm 3.8$, where
$$|\theta|=\frac{3.8}{1+3.8^{2}}=\frac{3.8}{15.44}\approx 0.2461.$$
The **global minimum** is
$$f=-1+\cos\left(\frac{3.8}{15.44}\right)\approx -1+0.96987=-0.03013,$$
at $(0,\pm 3.8)$.
