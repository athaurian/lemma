---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q194"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.8, Chapter Review (Concepts Test)"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ch05-ct"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 331)"
rubric_files: []
has_diagram: false
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

The centroid of a triangle with base on the x-axis has y-coordinate equal to one-third the altitude of the triangle.

## Hint

The centroid of a triangle is the average of its vertices.

## Solution

Put the base on $y = 0$ with vertices $(x_1, 0)$ and $(x_2, 0)$, and let the third vertex be $(x_3, h)$, so the altitude is $h$. The centroid of a triangle is the average of its vertices:

$$\bar{y} = \frac{0 + 0 + h}{3} = \frac{h}{3}.$$

Equivalently, slicing horizontally, the width at height $y$ is proportional to $h - y$, and

$$\bar{y} = \frac{\int_0^h y(h - y)\, dy}{\int_0^h (h - y)\, dy} = \frac{h^3/6}{h^2/2} = \frac{h}{3}.$$

$$\boxed{\text{True}}$$
