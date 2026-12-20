---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q382"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps103"
question_number: 61
question_label: "10.3 Exercise 61"
points: null
language: "en"
topics:
  - "conic-sections"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q382.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 538)"
rubric_files: []
has_diagram: false
---

## Problem

Find the points of $x^2 + 14xy + 49y^2 = 100$ that are closest to the origin.

## Hint

The left side is a perfect square, so the equation is a pair of parallel lines.

## Solution

$$x^2 + 14xy + 49y^2 = (x+7y)^2 = 100$$

so the graph consists of the two parallel lines

$$x + 7y = 10 \quad \text{and} \quad x + 7y = -10.$$

The point of a line closest to the origin is the foot of the perpendicular from the origin. For the line $x + 7y = 10$ the direction of the normal is $(1,7)$, so the foot is

$$\frac{10}{1^2+7^2}(1,7) = \frac{10}{50}(1,7) = \left(\frac{1}{5}, \frac{7}{5}\right).$$

For $x + 7y = -10$ the closest point is

$$\left(-\frac{1}{5}, -\frac{7}{5}\right).$$

The common distance is $\frac{10}{\sqrt{50}} = \sqrt{2}$.
