---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q403"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 12 Derivatives for Functions of Two or More Variables - Problem Set 12.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-ps123"
question_number: 14
question_label: "12.3 Exercise 14"
points: null
language: "en"
topics:
  - "multivariable-functions"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0601-q403.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 643 / book p. 634)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, find the indicated limit or state that it does not exist.

$$\lim_{(x,y)\to(0,0)}\frac{xy(x^2-y^2)}{x^2+y^2}$$

## Hint

Use polar coordinates: $x = r\cos\theta$, $y = r\sin\theta$.

## Solution

In polar coordinates,

$$\frac{xy(x^2-y^2)}{x^2+y^2} = \frac{r^2\cos\theta\sin\theta\cdot r^2\cos 2\theta}{r^2} = r^2\cos\theta\sin\theta\cos 2\theta,$$

whose absolute value is at most $r^2 \to 0$. Hence the limit is $0$.
