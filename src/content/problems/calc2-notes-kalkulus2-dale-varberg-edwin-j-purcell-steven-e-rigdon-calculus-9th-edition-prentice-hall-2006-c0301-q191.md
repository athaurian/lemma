---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q191"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q191.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

According to Pappus's Theorem, the volume of the solid obtained by revolving the region (of area 2) bounded by $y = \sin x$, $y = 0$, $x = 0$, and $x = \pi$ about the y-axis is $2(2\pi)\left(\frac{\pi}{2}\right) = 2\pi^2$.

## Hint

Pappus's Theorem gives $V = 2\pi \bar{x} A$, with $\bar{x}$ the distance from the centroid to the axis.

## Solution

The area is

$$A = \int_0^{\pi} \sin x\, dx = 2.$$

The x-coordinate of the centroid is

$$\bar{x} = \frac{1}{A}\int_0^{\pi} x \sin x\, dx = \frac{1}{2} \cdot \pi = \frac{\pi}{2},$$

using $\int x \sin x\, dx = \sin x - x\cos x$ and $\int_0^{\pi} x \sin x\, dx = \pi$.

Pappus's Theorem gives

$$V = 2\pi \bar{x} A = 2\pi \cdot \frac{\pi}{2} \cdot 2 = 2\pi^2,$$

which matches the printed computation $2(2\pi)(\pi/2) = 2\pi^2$.

$$\boxed{\text{True}}$$
