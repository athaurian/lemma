---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q033"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps105"
question_number: 41
question_label: "10.5 Exercise 41"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q033.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 551)"
rubric_files: []
has_diagram: false
---

## Problem

41. The perihelion and aphelion for the orbit of the asteroid Icarus are 17 and 183 million miles, respectively. What is the eccentricity of its elliptical orbit?

## Hint

Use $r_1 = ed/(1 + e)$ and $r_2 = ed/(1 - e)$, then eliminate $ed$.

## Solution

From Problem 40, $r_1 = ed/(1 + e)$ and $r_2 = ed/(1 - e)$. Adding and subtracting,

$$r_2 + r_1 = \frac{2ed}{1 - e^2}, \qquad r_2 - r_1 = \frac{2e^2d}{1 - e^2},$$

so

$$e = \frac{r_2 - r_1}{r_2 + r_1} = \frac{183 - 17}{183 + 17} = \frac{166}{200} = 0.83.$$