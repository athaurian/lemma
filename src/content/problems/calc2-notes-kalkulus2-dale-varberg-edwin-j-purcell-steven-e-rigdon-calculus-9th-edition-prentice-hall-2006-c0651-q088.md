---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q088"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps127"
question_number: 88
question_label: "12.7 Exercise 18"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 666)"
rubric_files: []
has_diagram: false
---

## Problem

18. Show that the equation of the tangent plane to the ellipsoid
$$\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}}+\frac{z^{2}}{c^{2}}=1$$
at $(x_{0},y_{0},z_{0})$ can be written in the form
$$\frac{x_{0}x}{a^{2}}+\frac{y_{0}y}{b^{2}}+\frac{z_{0}z}{c^{2}}=1$$

## Hint

Start from $\nabla F$ at $(x_{0},y_{0},z_{0})$ and use $x_{0}^{2}/a^{2}+y_{0}^{2}/b^{2}+z_{0}^{2}/c^{2}=1$.

## Solution

Let $F=\frac{x^{2}}{a^{2}}+\frac{y^{2}}{b^{2}}+\frac{z^{2}}{c^{2}}-1$. Then
$$\nabla F=\left(\frac{2x}{a^{2}},\frac{2y}{b^{2}},\frac{2z}{c^{2}}\right),$$
so the tangent plane at $(x_{0},y_{0},z_{0})$ is
$$\frac{2x_{0}}{a^{2}}(x-x_{0})+\frac{2y_{0}}{b^{2}}(y-y_{0})+\frac{2z_{0}}{c^{2}}(z-z_{0})=0.$$
Dividing by 2 and bringing the constant terms to the right,
$$\frac{x_{0}x}{a^{2}}+\frac{y_{0}y}{b^{2}}+\frac{z_{0}z}{c^{2}}=\frac{x_{0}^{2}}{a^{2}}+\frac{y_{0}^{2}}{b^{2}}+\frac{z_{0}^{2}}{c^{2}}.$$
Since $(x_{0},y_{0},z_{0})$ lies on the ellipsoid, the right side equals 1, hence
$$\frac{x_{0}x}{a^{2}}+\frac{y_{0}y}{b^{2}}+\frac{z_{0}z}{c^{2}}=1.$$