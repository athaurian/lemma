---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q323
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 27
question_label: '27'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q323.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

What are the dimensions of the right circular cylinder with greatest curved surface area that can be inscribed in a sphere of radius $r$?

## Hint

The curved surface area is $4\pi\rho h$ with $\rho^{2} + h^{2} = r^{2}$.

## Solution

Let the cylinder have radius $\rho$ and height $2h$, so $\rho^{2} + h^{2} = r^{2}$. The curved surface area is

$$S = 2\pi\rho\cdot 2h = 4\pi\rho h.$$

Maximize $\rho h$ with $h = \sqrt{r^{2} - \rho^{2}}$. From $\rho^{2}h^{2} = \rho^{2}(r^{2} - \rho^{2})$,

$$\frac{d}{d\rho}\left[\rho^{2}(r^{2} - \rho^{2})\right] = 2\rho r^{2} - 4\rho^{3} = 0 \implies \rho = \frac{r}{\sqrt{2}},$$

and then $h = \frac{r}{\sqrt{2}}$. So the dimensions are

$$\boxed{\text{radius } \frac{r}{\sqrt{2}}, \qquad \text{height } \sqrt{2}\,r},$$

and the greatest curved surface area is $2\pi r^{2}$.
