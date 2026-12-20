---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 49
question_label: "10.2 Exercise 49"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q293.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 530)"
rubric_files: []
has_diagram: false
---

## Problem

In 1957, Russia launched Sputnik I. Its elliptical orbit around the earth reached maximum and minimum distances from the earth of $583$ miles and $132$ miles, respectively. Assuming that the center of the earth is one focus and that the earth is a sphere of radius $4000$ miles, find the eccentricity of the orbit.

## Hint

Add the earth's radius to both given distances to get the apogee and perigee distances from the focus. Then $e = \frac{c}{a}$ with $2a$ the sum of those distances.

## Solution

Distances from the focus (center of the earth):

$$r_{\max} = 4000 + 583 = 4583, \qquad r_{\min} = 4000 + 132 = 4132.$$

Then

$$2a = 4583 + 4132 = 8715 \implies a = 4357.5,$$

and $r_{\min} = a - c$ gives

$$c = a - r_{\min} = 4357.5 - 4132 = 225.5.$$

The eccentricity is

$$e = \frac{c}{a} = \frac{225.5}{4357.5} \approx 0.052.$$
