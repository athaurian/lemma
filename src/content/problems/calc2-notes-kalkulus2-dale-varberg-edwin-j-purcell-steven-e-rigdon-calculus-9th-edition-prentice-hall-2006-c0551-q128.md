---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q128"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-ps107"
question_number: 36
question_label: "10.7 Exercise 36"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0551-q128.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 560)"
rubric_files: []
has_diagram: false
---

## Problem

36. Find the lengths of the limaçons $r = 2 + \cos\theta$ and $r = 2 + 4\cos\theta$ (see Example 1 of this section and Example 1 of Section 10.6).

## Hint

Use $L = \int_0^{2\pi}\sqrt{r^2 + r'^2}\,d\theta$ and note that the second case is twice the first.

## Solution

For $r = 2 + \cos\theta$, $r' = -\sin\theta$ and

$$r^2 + r'^2 = 4 + 4\cos\theta + 1 = 5 + 4\cos\theta,$$

so $L_1 = \int_0^{2\pi}\sqrt{5 + 4\cos\theta}\,d\theta \approx 13.365$. This is an elliptic integral with no elementary antiderivative.

For $r = 2 + 4\cos\theta$, $r' = -4\sin\theta$ and

$$r^2 + r'^2 = 4 + 16\cos\theta + 16 = 4(5 + 4\cos\theta),$$

so $L_2 = 2\int_0^{2\pi}\sqrt{5 + 4\cos\theta}\,d\theta = 2L_1 \approx 26.730$.