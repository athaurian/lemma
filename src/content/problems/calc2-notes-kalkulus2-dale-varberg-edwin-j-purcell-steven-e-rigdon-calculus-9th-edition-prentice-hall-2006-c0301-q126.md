---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q126"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 27
question_label: "27"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q126.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

Use Pappus's Theorem together with the known volume of a sphere to find the centroid of a semicircular region of radius $a$.

## Hint

Revolve the semicircle about its diameter. The sphere has volume $\frac{4}{3}\pi a^3$ and the semicircle has area $\frac{1}{2}\pi a^2$.

## Solution

Let the semicircular region be the half of the disk $x^2 + y^2 \le a^2$ with $y \ge 0$. Its area is

$$A = \frac{1}{2}\pi a^2,$$

and by symmetry its centroid is on the $y$-axis, at $(0, \bar{y})$.

Revolving the semicircle about the $x$-axis (its diameter) produces the full sphere of radius $a$, whose volume is $V = \frac{4}{3}\pi a^3$. The distance from the centroid to the axis is $\bar{y}$, so Pappus's Theorem gives

$$V = 2\pi\bar{y}A \quad\Rightarrow\quad \frac{4}{3}\pi a^3 = 2\pi\bar{y}\cdot\frac{1}{2}\pi a^2 = \pi^2 a^2 \bar{y}.$$

Solving,

$$\bar{y} = \frac{4\pi a^3/3}{\pi^2 a^2} = \frac{4a}{3\pi}.$$

$$\boxed{\bar{y} = \frac{4a}{3\pi}}$$
