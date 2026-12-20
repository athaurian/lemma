---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q020"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps125"
question_number: 20
question_label: "12.5 Exercise 20"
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

The temperature at $(x,y,z)$ of a solid sphere centered at the origin is $T(x,y,z)=100e^{-(x^{2}+y^{2}+z^{2})/100}$. Note that it is hottest at the origin. Show that the direction of greatest decrease in temperature is always a vector pointing away from the origin.

## Hint

Compute $\nabla T$ and observe that it is a negative scalar multiple of the position vector.

## Solution

Let $r^{2}=x^{2}+y^{2}+z^{2}$. By the chain rule, $\dfrac{\partial T}{\partial x}=100e^{-r^{2}/100}\cdot\left(-\dfrac{2x}{100}\right)=-2xe^{-r^{2}/100}$, and similarly for $y$ and $z$, so
$$\nabla T=-2e^{-r^{2}/100}(x,y,z).$$

The direction of greatest increase is $\nabla T$, which is a negative multiple of the position vector $(x,y,z)$, hence points toward the origin. The direction of greatest decrease is $-\nabla T=2e^{-r^{2}/100}(x,y,z)$, a positive multiple of the position vector. Therefore it always points directly away from the origin.
