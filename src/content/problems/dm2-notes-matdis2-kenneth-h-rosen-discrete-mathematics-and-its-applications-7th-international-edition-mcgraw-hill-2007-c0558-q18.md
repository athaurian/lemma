---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.4 Generating Functions - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558"
question_number: 18
question_label: "Exercise 18"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0558-q18.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 571 / book p. 550)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use generating functions to find the number of ways to select 14 balls from a jar containing 100 red balls, 100 blue balls, and 100 green balls so that no fewer than 3 and no more than 10 blue balls are selected. Assume that the order in which the balls are drawn does not matter.

## Hint

Red and green are unlimited for a selection of 14 balls, blue is restricted to 3 through 10. Take the coefficient of $x^{14}$.

## Solution

Since 14 balls are chosen in total, the 100-ball caps on red and green never bind. Red and green contribute $1/(1 - x)$ each, and blue contributes $x^3 + x^4 + \cdots + x^{10} = x^3(1 - x^8)/(1 - x)$:
$$\frac{1}{(1 - x)^2}\cdot\frac{x^3(1 - x^8)}{1 - x} = \frac{x^3(1 - x^8)}{(1 - x)^3}.$$
The coefficient of $x^{14}$ is the coefficient of $x^{11}$ in $(1 - x^8)/(1 - x)^3$. With $\dfrac{1}{(1-x)^3} = \sum_k \binom{k+2}{2}x^k$:
$$[x^{11}] = \binom{13}{2} - \binom{5}{2} = 78 - 10 = 68.$$
