---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q383"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 11 Geometry in Space and Vectors - Problem Set 11.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps113"
question_number: 57
question_label: "11.3 Exercise 57"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q383.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 582)"
rubric_files: []
has_diagram: false
---

## Problem

57. Find the smallest angle between the main diagonals of a rectangular box $4$ feet by $6$ feet by $10$ feet.

## Hint

The main diagonals are $\langle \pm4, \pm6, \pm10\rangle$. The angle of a pair is given by the absolute value of the cosine.

## Solution

Take $\mathbf{d}_1 = \langle 4, 6, 10\rangle$. Possible other diagonals give

$$\frac{|\mathbf{d}_1\cdot\mathbf{d}_2|}{\|\mathbf{d}_1\|^2} = \frac{|{-16 + 36 + 100}|}{152} = \frac{120}{152} = \frac{15}{19}, \qquad \frac{|16 - 36 + 100|}{152} = \frac{10}{19}, \qquad \frac{|16 + 36 - 100|}{152} = \frac{6}{19}.$$

The largest cosine, hence the smallest angle, is $15/19$:

$$\theta = \arccos\frac{15}{19} \approx 37.87^\circ.$$