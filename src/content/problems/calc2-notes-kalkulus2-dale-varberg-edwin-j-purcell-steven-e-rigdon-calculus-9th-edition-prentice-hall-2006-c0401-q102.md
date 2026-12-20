---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "7.3 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int \sin^{4} 6x \, dx$$

## Hint

Use the power-reduction identity $\sin^{4}\theta = \dfrac{3-4\cos 2\theta+\cos 4\theta}{8}$ with $\theta = 6x$.

## Solution

With $\theta = 6x$ and $d\theta = 6\,dx$,

$$\sin^{4}\theta = \left(\frac{1-\cos 2\theta}{2}\right)^{2} = \frac{3-4\cos 2\theta+\cos 4\theta}{8},$$

so

$$\int \sin^{4} 6x \, dx = \frac{1}{6}\int \frac{3-4\cos 2\theta+\cos 4\theta}{8}\,d\theta = \frac{1}{48}\left(3\theta - 2\sin 2\theta + \frac{\sin 4\theta}{4}\right)+C.$$

Substituting $\theta = 6x$:

$$\boxed{\int \sin^{4} 6x \, dx = \frac{3x}{8}-\frac{\sin 12x}{24}+\frac{\sin 24x}{192}+C}$$
