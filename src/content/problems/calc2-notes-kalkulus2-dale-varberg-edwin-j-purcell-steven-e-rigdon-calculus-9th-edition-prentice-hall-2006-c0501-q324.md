---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q324"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 3
question_label: "10.3 Exercise 3"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q324.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 537)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1–14, name the conic or limiting form represented by the given equation. Usually you will need to use the process of completing the square (see Examples 3–5).

$$9x^2 + 4y^2 + 72x - 16y + 124 = 0$$

## Hint

Factor $9$ from the $x$-terms and $4$ from the $y$-terms before completing the square.

## Solution

$$9(x^2 + 8x) + 4(y^2 - 4y) = -124$$

Complete the square inside each parenthesis, adding $9 \cdot 16$ and $4 \cdot 4$ to the right side.

$$9(x+4)^2 + 4(y-2)^2 = -124 + 144 + 16 = 36$$

Divide by $36$.

$$\frac{(x+4)^2}{4} + \frac{(y-2)^2}{9} = 1$$

Both squared terms are positive but the denominators differ, so this is an ellipse with center $(-4,2)$, horizontal semi-axis $2$ and vertical semi-axis $3$.
