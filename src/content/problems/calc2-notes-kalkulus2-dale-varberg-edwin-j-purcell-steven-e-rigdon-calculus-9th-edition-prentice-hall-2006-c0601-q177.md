---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q177"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 40
question_label: "11.9 Exercise 40"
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

As you may have guessed, there is a simple formula for expressing great-circle distance directly in terms of longitude and latitude. Let $(\alpha_1,\beta_1)$ and $(\alpha_2,\beta_2)$ be the longitude-latitude coordinates of two points on the surface of the earth, where we interpret N and E as positive and S and W as negative. Show that the great-circle distance between these points is $3960\gamma$ miles, where $0 \le \gamma \le \pi$ and

$$\cos\gamma = \cos(\alpha_1-\alpha_2)\cos\beta_1\cos\beta_2 + \sin\beta_1\sin\beta_2.$$

## Hint

Relate latitude to the spherical angle $\phi$: $\phi = 90^\circ - \beta$, and $\theta = \alpha$.

## Solution

Latitude $\beta$ is the complement of the polar angle: $\phi = 90^\circ-\beta$, so $\sin\phi = \cos\beta$ and $\cos\phi = \sin\beta$, while the longitude is the azimuth, $\theta = \alpha$. Substituting into Problem 39,

$$\cos\gamma = \cos(\alpha_1-\alpha_2)\cos\beta_1\cos\beta_2 + \sin\beta_1\sin\beta_2,$$

and the great-circle distance is $a\gamma$ with $a = 3960$ miles.
