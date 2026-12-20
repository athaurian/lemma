---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q589"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Chapter 7 Review"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 27
question_label: "7.7 Sample Test Problem 27"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q589.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-42, evaluate each integral.

$$\int \tan^3 2x\sec 2x\,dx$$

## Hint

Substitute $u = \sec 2x$, using $\tan^2 = \sec^2-1$.

## Solution

Write $\tan^3 2x\sec 2x = (\sec^2 2x-1)\sec 2x\tan 2x$. With $u = \sec 2x$, $du = 2\sec 2x\tan 2x\,dx$, so

$$\int\tan^3 2x\sec 2x\,dx = \frac12\int(u^2-1)\,du = \frac{u^3}{6}-\frac{u}{2}+C = \boxed{\frac{\sec^3 2x}{6}-\frac{\sec 2x}{2}+C}$$
