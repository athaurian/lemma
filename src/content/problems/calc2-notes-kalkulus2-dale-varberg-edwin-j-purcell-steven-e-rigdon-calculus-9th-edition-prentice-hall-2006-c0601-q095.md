---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q095"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps117"
question_number: 63
question_label: "11.7 Exercise 63"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 611 / book p. 602)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Demonstrate that the second formula in Theorem A can also be written as $\kappa = |y''\cos^3\phi|$, where $\phi$ is the angle of inclination of the tangent line to the graph of $y = f(x)$.

## Hint

$y' = \tan\phi$, $1+y'^2 = \sec^2\phi$, and $\kappa = |d\phi/ds|$ with $ds/dx = \sec\phi$.

## Solution

For the graph $y = f(x)$ the tangent has slope $y' = \tan\phi$, so

$$1+y'^2 = 1+\tan^2\phi = \sec^2\phi.$$

Differentiating $y' = \tan\phi$ with respect to $x$,

$$y'' = \sec^2\phi\,\frac{d\phi}{dx} \implies \frac{d\phi}{dx} = y''\cos^2\phi.$$

Also $\dfrac{ds}{dx} = \sqrt{1+y'^2} = \sec\phi$, so $\dfrac{dx}{ds} = \cos\phi$ and

$$\kappa = \left|\frac{d\phi}{ds}\right| = \left|\frac{d\phi}{dx}\right|\left|\frac{dx}{ds}\right| = |y''\cos^2\phi|\cdot|\cos\phi| = |y''\cos^3\phi|.$$
