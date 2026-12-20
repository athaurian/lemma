---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q021"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 21
question_label: "12.5 Exercise 21"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 655)"
rubric_files: []
has_diagram: false
---

## Problem

Find the gradient of $f(x,y,z)=\sin\sqrt{x^{2}+y^{2}+z^{2}}$. Show that the gradient always points directly toward the origin or directly away from the origin.

## Hint

Write $r=\sqrt{x^{2}+y^{2}+z^{2}}$ and use the chain rule, remembering that $\partial r/\partial x=x/r$.

## Solution

Let $r=\sqrt{x^{2}+y^{2}+z^{2}}$, so that $f=\sin r$. Since $\partial r/\partial x=x/r$, and similarly for $y$ and $z$,
$$\nabla f=\cos r\,\frac{(x,y,z)}{r}.$$

At every point with $r>0$, the vector $\dfrac{(x,y,z)}{r}$ is the unit vector pointing directly away from the origin. The factor $\cos r$ is a scalar, so $\nabla f$ is parallel to that radial vector: it points directly away from the origin where $\cos r>0$ and directly toward the origin where $\cos r<0$. (Where $\cos r=0$ the gradient vanishes, and at the origin it is not defined.)
