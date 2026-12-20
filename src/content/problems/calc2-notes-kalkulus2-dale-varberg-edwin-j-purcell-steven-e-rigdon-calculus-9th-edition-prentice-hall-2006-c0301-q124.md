---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q124"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 25
question_label: "25"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q124.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 323)"
rubric_files: []
has_diagram: false
---

## Problem

Use Pappus's Theorem to find the volume of the solid obtained when the region bounded by $y = x^3$, $y = 0$, and $x = 1$ is revolved about the $y$-axis (see Problem 11 for the centroid). Do the same problem by the method of cylindrical shells to check your answer.

## Hint

Pappus's Theorem says $V = 2\pi \bar{x} A$ for revolution about the $y$-axis. The centroid of this region is $\left(\frac{4}{5}, \frac{2}{7}\right)$ and its area is $\frac{1}{4}$.

## Solution

The region is the same one as in Problem 11, so its area is $A = \frac{1}{4}$ and its centroid is $\left(\bar{x}, \bar{y}\right) = \left(\frac{4}{5}, \frac{2}{7}\right)$.

By Pappus's Theorem, the volume of the solid of revolution about the $y$-axis is the area times the distance traveled by the centroid:

$$V = 2\pi\bar{x}A = 2\pi\cdot\frac{4}{5}\cdot\frac{1}{4} = \frac{2\pi}{5}.$$

Check with cylindrical shells. A shell at radius $x$ has height $x^3$ and thickness $dx$, so

$$V = 2\pi\int_0^1 x\cdot x^3\,dx = 2\pi\int_0^1 x^4\,dx = 2\pi\cdot\frac{1}{5} = \frac{2\pi}{5}.$$

Both methods agree.

$$\boxed{V = \frac{2\pi}{5}}$$
