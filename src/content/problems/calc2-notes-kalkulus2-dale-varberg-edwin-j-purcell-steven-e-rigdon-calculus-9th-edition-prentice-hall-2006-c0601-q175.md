---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q175"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 38
question_label: "11.9 Exercise 38"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 622 / book p. 613)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $(\rho_1,\theta_1,\phi_1)$ and $(\rho_2,\theta_2,\phi_2)$ be the spherical coordinates of two points, and let $d$ be the straight-line distance between them. Show that

$$d = \left\{(\rho_1-\rho_2)^2 + 2\rho_1\rho_2\left[1-\cos(\theta_1-\theta_2)\sin\phi_1\sin\phi_2-\cos\phi_1\cos\phi_2\right]\right\}^{1/2}$$

## Hint

The Cartesian unit vectors are $\mathbf{u} = (\sin\phi\cos\theta,\sin\phi\sin\theta,\cos\phi)$. Use $d^2 = \rho_1^2+\rho_2^2-2\rho_1\rho_2\,\mathbf{u}_1\cdot\mathbf{u}_2$.

## Solution

The position vectors are $\rho_1\mathbf{u}_1$ and $\rho_2\mathbf{u}_2$ with

$$\mathbf{u} = \sin\phi\cos\theta\,\mathbf{i} + \sin\phi\sin\theta\,\mathbf{j} + \cos\phi\,\mathbf{k}.$$

Then

$$\mathbf{u}_1\cdot\mathbf{u}_2 = \sin\phi_1\sin\phi_2(\cos\theta_1\cos\theta_2+\sin\theta_1\sin\theta_2) + \cos\phi_1\cos\phi_2 = \cos(\theta_1-\theta_2)\sin\phi_1\sin\phi_2 + \cos\phi_1\cos\phi_2.$$

By the law of cosines in vector form,

$$d^2 = |\rho_1\mathbf{u}_1-\rho_2\mathbf{u}_2|^2 = \rho_1^2+\rho_2^2-2\rho_1\rho_2\,\mathbf{u}_1\cdot\mathbf{u}_2 = (\rho_1-\rho_2)^2 + 2\rho_1\rho_2(1-\mathbf{u}_1\cdot\mathbf{u}_2),$$

which is the stated formula.
