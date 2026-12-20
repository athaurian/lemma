---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q178"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps119"
question_number: 41
question_label: "11.9 Exercise 41"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q178.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 622 / book p. 613)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use Problem 40 to find the great-circle distance between each pair of places.

(a) New York and Greenwich (see Problem 34)

(b) St. Paul and Turin (see Problem 35)

(c) Turin and the South Pole (use $\alpha_1 = \alpha_2$)

(d) New York and Cape Town ($18.4^\circ$ E, $33.9^\circ$ S)

(e) Two points on the equator with longitudes $100^\circ$ E and $80^\circ$ W, respectively

## Hint

Apply $\cos\gamma = \cos(\alpha_1-\alpha_2)\cos\beta_1\cos\beta_2+\sin\beta_1\sin\beta_2$ and multiply $\gamma$ by 3960.

## Solution

(a) New York to Greenwich: $\gamma \approx 0.8801$, so $d \approx 3485$ miles.

(b) St. Paul to Turin: $\gamma \approx 1.1496$, so $d \approx 4552$ miles.

(c) Turin to the South Pole: $\beta_1 = 45^\circ$, $\beta_2 = -90^\circ$, so $\cos\gamma = -\sin 45^\circ$ and $\gamma = 135^\circ = 2.3562$, giving $d \approx 9331$ miles.

(d) New York to Cape Town: $\cos\gamma = \cos(92.4^\circ)\cos 40.4^\circ\cos(-33.9^\circ)+\sin 40.4^\circ\sin(-33.9^\circ) \approx -0.3880$, so $\gamma \approx 1.9692$ and $d \approx 7798$ miles.

(e) On the equator $\beta_1 = \beta_2 = 0$, and the longitude difference is $180^\circ$, so $\gamma = \pi$ and $d = 3960\pi \approx 12441$ miles, half the circumference.
