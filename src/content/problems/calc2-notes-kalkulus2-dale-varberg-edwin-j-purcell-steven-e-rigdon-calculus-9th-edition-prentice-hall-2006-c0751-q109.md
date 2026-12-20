---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-q109"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 14 Vector Calculus - Problem Set 14.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0751-ps146"
question_number: 16
question_label: "14.6 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
  - "multivariable-functions"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 778)"
rubric_files: []
has_diagram: false
---

## Problem

Use the result of Problem 15 to verify the formula for the volume of a right circular cylinder of height $h$ and radius $a$.

## Hint

On the lateral surface $\mathbf{F}\cdot\mathbf{n} = a$, on the top $\mathbf{F}\cdot\mathbf{n} = h$, and on the bottom it is $0$.

## Solution

Take the cylinder $x^2 + y^2 \le a^2$, $0 \le z \le h$, with $\mathbf{F} = \mathbf{r}$.

- Lateral surface: $\mathbf{n} = (x\mathbf{i} + y\mathbf{j})/a$, so $\mathbf{F}\cdot\mathbf{n} = a$ and the integral is $a\cdot 2\pi a h = 2\pi a^2 h$.
- Top $z = h$: $\mathbf{n} = \mathbf{k}$ and $\mathbf{F}\cdot\mathbf{n} = h$, giving $h\pi a^2$.
- Bottom $z = 0$: $\mathbf{F}\cdot\mathbf{n} = -z = 0$.

Hence $\frac{1}{3}(2\pi a^2 h + \pi a^2 h) = \pi a^2 h$, the correct volume.
