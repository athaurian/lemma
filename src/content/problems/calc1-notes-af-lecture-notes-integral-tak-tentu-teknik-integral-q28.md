---
id: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q28"
course: "calc1"
academic_year: "2026/2027"
term: "Odd"
assessment_type: "other"
assessment_title: "Notes Calculus 1 - af_lecture_notes_integral_tak_tentu_teknik_integral"
paper_slug: "calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral"
question_number: 28
question_label: "Contoh (p. 24)"
points: null
language: "id"
topics:
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q28.py"
source_files:
  - "calc_01/refs/af_lecture_notes_integral_tak_tentu_teknik_integral.pdf (p. 24)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

$$\int \frac{\sqrt{x^2-3}}{x}\,dx$$

## Hint

This is the trigonometric-substitution case $\sqrt{x^2-a^2}$: set $x = \sqrt{3}\sec\theta$.

## Solution

For $x \gt \sqrt{3}$, set

$$x = \sqrt{3}\sec\theta, \qquad dx = \sqrt{3}\sec\theta\tan\theta\,d\theta, \qquad \sqrt{x^2-3} = \sqrt{3}\tan\theta.$$

Then

$$\int \frac{\sqrt{x^2-3}}{x}\,dx = \int \frac{\sqrt{3}\tan\theta\cdot\sqrt{3}\sec\theta\tan\theta}{\sqrt{3}\sec\theta}\,d\theta = \sqrt{3}\int \tan^2\theta\,d\theta.$$

Since $\tan^2\theta = \sec^2\theta - 1$,

$$= \sqrt{3}\left(\tan\theta - \theta\right) + C.$$

Back-substitute $\tan\theta = \dfrac{\sqrt{x^2-3}}{\sqrt{3}}$ and $\theta = \arctan\dfrac{\sqrt{x^2-3}}{\sqrt{3}}$:

$$= \boxed{\sqrt{x^2-3} - \sqrt{3}\arctan\left(\frac{\sqrt{x^2-3}}{\sqrt{3}}\right) + C}.$$

(Equivalently, the substitution $u = \sqrt{x^2-3}$ gives $\displaystyle\int\frac{u^2}{u^2+3}\,du$, which leads to the same answer.)
