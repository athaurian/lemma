---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps102"
question_number: 50
question_label: "10.2 Exercise 50"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 531)"
rubric_files: []
has_diagram: false
---

## Problem

The orbit of the planet Pluto has an eccentricity $0.249$. The closest that Pluto comes to the sun is $29.65$ AU, and the farthest is $49.31$ AU. Find the major and minor diameters.

## Hint

The perihelion and aphelion distances are $a(1-e)$ and $a(1+e)$, so their sum is $2a$ and their average is $a$. Then $b = a\sqrt{1-e^2}$.

## Solution

With the sun at a focus, the closest and farthest distances are

$$r_{\min} = a(1-e) = 29.65, \qquad r_{\max} = a(1+e) = 49.31.$$

Adding,

$$2a = 29.65 + 49.31 = 78.96 \text{ AU} \quad (\text{major diameter}), \qquad a = 39.48.$$

Then

$$b = a\sqrt{1 - e^2} = 39.48\sqrt{1 - 0.249^2} = 39.48\sqrt{0.937999} \approx 38.24,$$

so the minor diameter is

$$2b \approx 76.47 \text{ AU}.$$
