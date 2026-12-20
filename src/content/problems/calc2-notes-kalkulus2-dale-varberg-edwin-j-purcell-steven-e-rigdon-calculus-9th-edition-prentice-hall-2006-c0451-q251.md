---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q251"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.2 - Infinite Series"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451"
question_number: 25
question_label: "9.2 Exercise 25"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0451-q251.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 470)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

25. A ball is dropped from a height of 100 feet. Each time it hits the floor, it rebounds to $\frac{2}{3}$ its previous height. Find the total distance it travels before coming to rest.

## Hint

The first drop is 100 feet. Each rebound height is traversed twice, going up and coming down.

## Solution

The ball first falls $100$ feet. After the first hit it rises to $100 \cdot \frac{2}{3}$ feet and falls the same distance, then rises and falls $100 \cdot \left(\frac{2}{3}\right)^2$ feet, and so on. The total distance is

$D = 100 + 2\left[100 \cdot \frac{2}{3} + 100\left(\frac{2}{3}\right)^2 + \cdots\right] = 100 + 200\left(\frac{2}{3}\right)\sum_{k=0}^{\infty} \left(\frac{2}{3}\right)^k$.

The geometric sum is $\frac{1}{1-2/3} = 3$, so

$D = 100 + 200 \cdot \frac{2}{3} \cdot 3 = 100 + 400 = 500 \text{ feet}$.

The ball travels $500$ feet in total.
